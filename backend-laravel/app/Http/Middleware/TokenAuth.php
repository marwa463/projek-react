<?php
namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use App\Models\User;

class TokenAuth
{
    public function handle(Request $request, Closure $next)
    {
        $token = $request->bearerToken();
        if (!$token) return response()->json(['message'=>'Token required'],401);

        $hashed = hash('sha256',$token);
        $user = User::where('api_token',$hashed)->first();
        if (!$user) return response()->json(['message'=>'Invalid token'],401);

        $request->user = $user;
        return $next($request);
    }
}