<?php
namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Blog;
use App\Models\Slide;
use App\Models\Photo;
use App\Models\Video;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class BlogController extends Controller
{
    // ========== PUBLIC ==========
    // Home page API: slides + 3 latest blog/photo/video
    public function home() {
        $slides = Slide::orderBy('created_at')->get();
        $latest_blogs = Blog::where('status', 'Publish')
            ->orderBy('created_at','desc')
            ->take(3)
            ->get();
        $latest_photos = Photo::orderBy('created_at','desc')->take(3)->get();
        $latest_videos = Video::orderBy('created_at','desc')->take(3)->get();

        return response()->json(compact('slides','latest_blogs','latest_photos','latest_videos'));
    }

    // List blogs (public)
    public function index(Request $request) {
        $blogs = Blog::where('status', 'Publish')
            ->orderBy('created_at','desc')
            ->get();
        return response()->json($blogs);
    }

    // Show single blog by SLUG (public)
    public function show($slug) {
        $blog = Blog::where('slug',$slug)->firstOrFail();
        return response()->json($blog);
    }

    // ========== ADMIN ==========
    // List all blogs (admin - tanpa filter publish)
    public function adminIndex() {
        $blogs = Blog::orderBy('created_at','desc')->get();
        return response()->json($blogs);
    }

    // Show single blog by ID (admin)
    public function adminShow($id) {
        $blog = Blog::findOrFail($id);
        return response()->json($blog);
    }

    // Create new blog
    public function store(Request $request) {
        $request->validate([
            'title' => 'required',
            'content' => 'required'
        ]);

        $blog = new Blog();
        $blog->title = $request->title;
        $blog->slug = Str::slug($request->title).'-'.time(); // biar unik
        $blog->content = $request->content;

        // kalau ada gambar
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('blogs','public');
            $blog->image = $path;
        }

        $blog->category = $request->category ?? null; // nullable
        $blog->status = $request->status ?? 'Draft'; // default Draft
        $blog->save();

        return response()->json($blog);
    }

    // Update blog
    public function update(Request $request, $id) {
        $blog = Blog::findOrFail($id);
        $blog->title = $request->title ?? $blog->title;
        $blog->slug = Str::slug($blog->title).'-'.time();
        $blog->content = $request->content ?? $blog->content;
        $blog->category = $request->category ?? $blog->category;
        $blog->status = $request->status ?? $blog->status;

        if ($request->hasFile('image')) {
            if ($blog->image) Storage::disk('public')->delete($blog->image);
            $path = $request->file('image')->store('blogs','public');
            $blog->image = $path;
        }

        $blog->save();
        return response()->json($blog);
    }

    // Delete blog
    public function destroy($id) {
        $blog = Blog::findOrFail($id);
        if ($blog->image) Storage::disk('public')->delete($blog->image);
        $blog->delete();
        return response()->json(['message'=>'Blog deleted']);
    }
}
