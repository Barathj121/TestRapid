import type { FunctionalComponent } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { usePage, usePageHeader, useInterval } from '@gbu/rapid-providers';
import './Home.scss';

/**
 * HOC for animating items in the carousel.
 *
 * @param props The props for the component, contains an active key.
 * @returns The JSX for the animated component.
 */
const AnimateItem: FunctionalComponent<{ active: boolean }> = (props) => {
  const [classes, setClasses] = useState('gbu-carousel-slide-text');

  useEffect(() => {
    if (props.active) {
      setClasses((oldClasses) => {
        return `${oldClasses} gbu-carousel-slide-text--animate`;
      });
    }
    return () => {
      setClasses('gbu-carousel-slide-text');
    };
  }, [props.active]);

  return <p class={classes}>{props.children}</p>;
};

const slides = [
  <div key="first" class="gbu-carousel-text-item">
    <div class="oj-flex oj-flex-item oj-sm-flex-direction-column oj-sm-padding-2x-horizontal">
      <div class="gbu-carousel-slide-text-title">GBU JET Foundation</div>
      <div class="gbu-carousel-slide-text-subtitle">
        With RAPID application development you can develop standalone applications that are fast to develop, deploy, and easy to maintain.
      </div>
    </div>
  </div>,
  <div key="second" class="gbu-carousel-text-item">
    <div class="oj-flex oj-flex-item oj-sm-flex-direction-column">
      <div class="gbu-carousel-slide-text-title">Everything you need, all in one place</div>
      <div class="gbu-carousel-slide-text-subtitle">
        JET, Spectra components, and Redwood page templates all in one place. Pre-integrated with services (IDCS) and tooling (Jest, Cypress).
      </div>
    </div>
  </div>,
  <div key="third" class="gbu-carousel-text-item">
    <div class="oj-flex">
      <div class="oj-flex oj-flex-item oj-sm-flex-direction-column">
        <div class="gbu-carousel-slide-text-title">Get Started</div>
        <div class="gbu-carousel-slide-text-subtitle">For more see our documentation, examples, and follow along with our journey on slack</div>
      </div>
      <div class="oj-flex oj-flex-item oj-sm-flex-direction-column">
        <div class="gbu-carousel-slide-text-subtitle">
          <div class="oj-panel">
            <div class="gbu-item-demo-card-content">
              <p>
                See our{' '}
                <a rel="noreferrer" target="_blank" href="https://gbuconfluence.us.oracle.com/pages/viewpage.action?pageId=266302094">
                  Documentation
                </a>
              </p>
              <p>
                Check out our demos in{' '}
                <a rel="noreferrer" target="_blank" href="https://rapid.oraclecorp.com:8888/">
                  Storybook
                </a>
              </p>
              <p>
                Take a look at our{' '}
                <a rel="noreferrer" target="_blank" href="http://rapid.oraclecorp.com:8080/">
                  API Reference
                </a>
              </p>
              <p>
                Follow along on{' '}
                <a rel="noreferrer" target="_blank" href="https://gbu-core.slack.com/archives/C0359HUEW3X">
                  #rapid-ui-collaboration
                </a>
              </p>
              <p>Click on the Ask Oracle button below to get started!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>,
];

/**
 *  Example home page for RAPID applications.
 *
 *  @returns JSX for the home page.
 */
export const Home: FunctionalComponent = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [carouselClasses, setCarouselClasses] = useState('gbu-carousel');
  const [continueInterval, setContinueInterval] = useState(true);

  usePageHeader({
    showHeader: false,
  });

  usePage({
    documentTitle: 'GBU JET Foundation - RAPID Application',
    id: 'home',
    layout: 'edgeToEdge',
  });

  useEffect(() => {
    setTimeout(() => {
      if (currentSlide === 1) {
        setCarouselClasses((currentClasses) => {
          return `${currentClasses} gbu-carousel--orange`;
        });
      } else {
        setCarouselClasses('gbu-carousel');
      }
    });
  }, [currentSlide]);

  useInterval(() => {
    if (continueInterval) {
      setCurrentSlide((oldSlide) => {
        if (oldSlide === slides.length - 1) {
          return 0;
        }
        return oldSlide + 1;
      });
    }
  }, 10000);

  return (
    <>
      <section class={carouselClasses}>
        {slides.map((slide, index) => {
          let classes = 'gbu-carousel-item';

          if (index === currentSlide) {
            classes += ' gbu-carousel-item--active';
          }

          return (
            <section key={index} id={`gbu-carousel-item-${index}`} class={classes}>
              <AnimateItem active={index === currentSlide}>{slide}</AnimateItem>
            </section>
          );
        })}
        <div class="oj-flex oj-flex-item oj-sm-12 oj-md-12 oj-sm-justify-content-center oj-sm-align-items-center gbu-carousel-control">
          {slides.map((_item, index) => {
            let classes = 'gbu-progress';

            if (index === currentSlide) {
              classes += ' gbu-progress--complete';
            }

            return (
              <div
                key={index}
                onClick={() => {
                  setContinueInterval(false);
                  setCurrentSlide(index);
                }}
                class="oj-flex oj-sm-align-items-center gbu-progress-container"
              >
                <div class="gbu-progress transparent">
                  <div class={classes} />
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <a href="#gbu-main-content" class="oj-helper-hidden-accessible">
        Skip to Main content
      </a>
    </>
  );
};

export default Home;
