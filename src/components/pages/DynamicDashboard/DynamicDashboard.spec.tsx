import { render } from '@testing-library/preact';
import { axe } from 'jest-axe';
import DynamicDashboardPage from './DynamicDashboard';
import fetchMock from 'jest-fetch-mock';

describe('The Dynamic Dashboard page', () => {
  it('should be accessible', async () => {
    fetchMock.mockResponse(
      JSON.stringify({
        data: [
          {
            id: 'Test-Tile-1',
            title: 'Chart Tile',
            currentSize: 'default',
            displaySide: 'front',
            defaultSize: '2x2',
            loadingShadow: 'default',
            draggable: true,
            flippable: true,
            loaded: true,
            visible: true,
            actions: [
              {
                id: 'Test-Tile-1_actions_flip',
                title: 'Flip',
                icon: 'oj-ux-ico-reverse-direction',
                type: 'flip',
                disabled: false,
                params: {},
              },
            ],
            frontContent: 'TileChart',
            backContent: 'This is the back of the Chart Tile.',
            params: {},
          },
        ],
      })
    );

    const { container } = render(<DynamicDashboardPage />);
    const result = await axe(container);
    expect(result).toHaveNoViolations();
  });
});
