import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Col } from 'reactstrap';
import classnames from 'classnames';
import { Routes, Route } from 'react-router-dom';
import Hammer from 'rc-hammerjs';

import Header from './DocumentationHeader';
import Sidebar from './DocumentationSidebar';
import { openSidebar, closeSidebar } from '../actions/navigation';
import s from '../components/Layout/Layout.module.scss';
import sd from './styles.module.scss';

// Pages
import Overview from './pages/getting-started/Overview';
import Licences from './pages/getting-started/Licences';
import QuickStart from './pages/getting-started/QuickStart';
import Alerts from './pages/components/Alerts';
import Badge from './pages/components/Badge';
import Buttons from './pages/components/Buttons';
import Card from './pages/components/Card';
import Carousel from './pages/components/Carousel';
import Modal from './pages/components/Modal';
import Nav from './pages/components/Nav';
import Navbar from './pages/components/Navbar';
import Popovers from './pages/components/Popovers';
import Progress from './pages/components/Progress';
import Tabs from './pages/components/Tabs';
import Libs from './pages/Libs';
import Pages from './pages/Pages';

class Layout extends React.Component {
  static propTypes = {
    sidebarStatic: PropTypes.bool,
    sidebarOpened: PropTypes.bool,
    dispatch: PropTypes.func.isRequired,
  };

  static defaultProps = {
    sidebarStatic: false,
    sidebarOpened: false,
  };

  constructor(props) {
    super(props);
    this.handleSwipe = this.handleSwipe.bind(this);

    this.state = {
      chatOpen: false,
      width: window.innerWidth,
    };
  }

  handleResize() {
    this.setState({ width: window.innerWidth });

    if (window.innerWidth < 768 && this.props.sidebarOpened) {
      this.props.dispatch(closeSidebar());
    }
  }

  handleSwipe(e) {
    if ('ontouchstart' in window) {
      if (e.direction === 4 && !this.state.chatOpen) {
        this.props.dispatch(openSidebar());
        return;
      }

      if (e.direction === 2 && this.props.sidebarOpened) {
        this.props.dispatch(closeSidebar());
        return;
      }
    }
  }

  render() {
    return (
      <div
        className={[
          s.root,
          sd.root,
          this.state.width > 768 && s.sidebarStatic,
          this.state.width < 768 && !this.props.sidebarOpened ? s.sidebarClose : '',
        ].join(' ')}
      >
        <Header />
        <div>
          <Hammer onSwipe={this.handleSwipe}>
            <main className={classnames(s.content, sd.content, 'documentationPage')}>
              <div className="container">
                <div className="row">
                  <Sidebar width={this.state.width} />
                  <Col xl={10} md={9}>
                    <Routes>
                      {/* Getting Started */}
                      <Route path="getting-started/overview" element={<Overview />} />
                      <Route path="getting-started/licences" element={<Licences />} />
                      <Route path="getting-started/quick-start" element={<QuickStart />} />

                      {/* Components */}
                      <Route path="components/alerts" element={<Alerts />} />
                      <Route path="components/badge" element={<Badge />} />
                      <Route path="components/buttons" element={<Buttons />} />
                      <Route path="components/card" element={<Card />} />
                      <Route path="components/carousel" element={<Carousel />} />
                      <Route path="components/modal" element={<Modal />} />
                      <Route path="components/nav" element={<Nav />} />
                      <Route path="components/navbar" element={<Navbar />} />
                      <Route path="components/popovers" element={<Popovers />} />
                      <Route path="components/tabs-accordion" element={<Tabs />} />
                      <Route path="components/progress" element={<Progress />} />

                      {/* Others */}
                      <Route path="libs" element={<Libs />} />
                      <Route path="pages" element={<Pages />} />
                    </Routes>
                  </Col>
                </div>
              </div>
            </main>
          </Hammer>
        </div>
      </div>
    );
  }
}

function mapStateToProps(store) {
  return {
    sidebarOpened: store.navigation.sidebarOpened,
    sidebarStatic: store.navigation.sidebarStatic,
  };
}

export default connect(mapStateToProps)(Layout);
