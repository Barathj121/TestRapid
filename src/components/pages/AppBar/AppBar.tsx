import type { FunctionalComponent } from 'preact';
import { usePage, usePageHeader } from '@gbu/rapid-providers';

/**
 *  Example home page for RAPID applications.
 *
 *  @returns JSX for the home page.
 */
export const AppBar: FunctionalComponent = () => {
  usePageHeader({
    pageTitle: 'App Bar Test',
    displayOptions: {
      goToParent: false,
    },
  });

  usePage({
    mode: 'light',
    theme: 'default',
    id: 'app-bar',
    layout: 'fixedWidth',
    navigationStyle: 'classic',
  });

  return (
    <div class={'oj-gbu-example-global'}>
      <div class="oj-sm-margin-3x-top oj-md-margin-6x-top oj-sm-only-margin-3x-horizontal oj-md-only-margin-6x-horizontal oj-lg-margin-10x-horizontal oj-lg-padding-2x-horizontal">
        <main id="gbu-app-bar-main-content">
          <p>Main content here...</p>
        </main>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur ipsum nulla, varius ac luctus tristique, lacinia laoreet leo.
          Pellentesque ac justo augue. Nullam et velit sed tortor molestie facilisis. Nam porttitor hendrerit felis, ut tristique leo luctus vitae.
          Interdum et malesuada fames ac ante ipsum primis in faucibus. Vivamus a lacus nisi. Vivamus tempus sagittis ullamcorper. Ut augue mi,
          facilisis sit amet ante luctus, ultricies cursus velit. Praesent ultricies libero vel lobortis tempus. Phasellus porta, justo non lacinia
          faucibus, justo nisl suscipit neque, in bibendum diam sem non arcu. Nam malesuada eleifend rutrum. Ut at consectetur massa. Aenean non
          molestie nulla. Morbi aliquam orci eu nisl ornare dapibus. Aliquam pellentesque mauris arcu, at dictum nunc interdum id.
        </p>
        <p>
          Aliquam accumsan venenatis eros id laoreet. Nunc molestie libero odio, et hendrerit magna vestibulum a. In vitae nibh id ipsum varius
          tincidunt nec at risus. Duis lacinia dignissim nisi, vitae pretium augue dignissim et. Vestibulum ante ipsum primis in faucibus orci luctus
          et ultrices posuere cubilia curae; Quisque sit amet est vitae turpis efficitur congue semper et orci. Orci varius natoque penatibus et
          magnis dis parturient montes, nascetur ridiculus mus. Curabitur ut lectus ipsum. Nullam ex ante, aliquet vel porttitor sed, bibendum sit
          amet lorem. Integer ac nunc porta, tincidunt lectus ac, sollicitudin dui. Donec cursus tempor luctus. Vivamus vitae dui eget ex sollicitudin
          ullamcorper vitae at orci.
        </p>
        <p>
          Aliquam accumsan venenatis eros id laoreet. Nunc molestie libero odio, et hendrerit magna vestibulum a. In vitae nibh id ipsum varius
          tincidunt nec at risus. Duis lacinia dignissim nisi, vitae pretium augue dignissim et. Vestibulum ante ipsum primis in faucibus orci luctus
          et ultrices posuere cubilia curae; Quisque sit amet est vitae turpis efficitur congue semper et orci. Orci varius natoque penatibus et
          magnis dis parturient montes, nascetur ridiculus mus. Curabitur ut lectus ipsum. Nullam ex ante, aliquet vel porttitor sed, bibendum sit
          amet lorem. Integer ac nunc porta, tincidunt lectus ac, sollicitudin dui. Donec cursus tempor luctus. Vivamus vitae dui eget ex sollicitudin
          ullamcorper vitae at orci.
        </p>
        <p>
          Aliquam accumsan venenatis eros id laoreet. Nunc molestie libero odio, et hendrerit magna vestibulum a. In vitae nibh id ipsum varius
          tincidunt nec at risus. Duis lacinia dignissim nisi, vitae pretium augue dignissim et. Vestibulum ante ipsum primis in faucibus orci luctus
          et ultrices posuere cubilia curae; Quisque sit amet est vitae turpis efficitur congue semper et orci. Orci varius natoque penatibus et
          magnis dis parturient montes, nascetur ridiculus mus. Curabitur ut lectus ipsum. Nullam ex ante, aliquet vel porttitor sed, bibendum sit
          amet lorem. Integer ac nunc porta, tincidunt lectus ac, sollicitudin dui. Donec cursus tempor luctus. Vivamus vitae dui eget ex sollicitudin
          ullamcorper vitae at orci.
        </p>
      </div>
    </div>
  );
};

export default AppBar;
