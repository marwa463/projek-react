import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { TransitionGroup, CSSTransition } from 'react-transition-group';
import Hammer from 'rc-hammerjs';

// Reducers & Actions
import { DashboardThemes, SidebarTypes } from '../../reducers/layout';
import { openSidebar, closeSidebar } from '../../actions/navigation';

// Components
import Header from '../Header';
import Sidebar from '../Sidebar';
import Helper from '../Helper';
import BreadcrumbHistory from '../BreadcrumbHistory';
import s from './Layout.module.scss';

// Pages (pastikan semua sudah di-import)
import Dashboard from '../../pages/Dashboard';

function Layout(props) {
  const location = useLocation();

  const handleSwipe = (e) => {
    if ('ontouchstart' in window) {
      if (e.direction === 4 && !props.chatOpen) {
        props.dispatch(openSidebar());
        return;
      }
      if (e.direction === 2 && props.sidebarOpened) {
        props.dispatch(closeSidebar());
        return;
      }
    }
  };

  return (
    <div
      className={[
        s.root,
        `dashboard-${
          localStorage.getItem("sidebarType") === SidebarTypes.TRANSPARENT
            ? "light"
            : localStorage.getItem("dashboardTheme")
        }`,
        `theme-${
          localStorage.getItem("themeColor")
            ? localStorage.getItem("themeColor").replace('#', '')
            : '333964'
        }`,
        'light-blue-dashboard',
        'sidebar-' + props.sidebarPosition,
        'sidebar-' + props.sidebarVisibility,
        `dashboard-${props.dashboardTheme}`,
      ].join(' ')}
    >
      <div className={s.wrap}>
        <Header />
        <Helper />
        <Sidebar />
        <Hammer onSwipe={handleSwipe}>
          <main className={s.content}>
            <BreadcrumbHistory url={location.pathname} />

            {/* Animasi transisi antar halaman */}
            <TransitionGroup component={null}>
              <CSSTransition key={location.key} classNames="fade" timeout={200}>
                <Routes location={location}>
                  {/* Contoh redirect → Navigate */}
                  <Route path="/app/main" element={<Navigate to="/app/main/dashboard" replace />} />
                  <Route path="/app/main/dashboard" element={<Dashboard />} />
                  <Route path="/admin" element={<Navigate to="/admin/users" replace />} />

                  {/* Default fallback → kalau nggak ada route */}
                  <Route path="*" element={<Navigate to="/app/main/dashboard" replace />} />
                </Routes>
              </CSSTransition>
            </TransitionGroup>

            <footer className={s.contentFooter}>
              Light Blue React Dashboard - React admin template made by{' '}
              <a href="https://flatlogic.com">Flatlogic</a>
            </footer>
          </main>
        </Hammer>
      </div>
    </div>
  );
}

Layout.propTypes = {
  sidebarStatic: PropTypes.bool,
  sidebarOpened: PropTypes.bool,
  dashboardTheme: PropTypes.string,
  dispatch: PropTypes.func.isRequired,
};

Layout.defaultProps = {
  sidebarStatic: false,
  sidebarOpened: false,
  dashboardTheme: DashboardThemes.DARK,
};

function mapStateToProps(store) {
  return {
    sidebarOpened: store.navigation.sidebarOpened,
    sidebarPosition: store.navigation.sidebarPosition,
    sidebarVisibility: store.navigation.sidebarVisibility,
    themeColor: store.layout.themeColor,
    dashboardTheme: store.layout.dashboardTheme,
  };
}

export default connect(mapStateToProps)(Layout);
