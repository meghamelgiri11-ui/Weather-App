/**
 * @jest-environment jsdom
 */

const { getWeather, displayWeather } = require('./script');

// Mocking fetch
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({
        name: 'London',
        main: { temp: 15 },
        weather: [{ main: 'Clear' }]
    }),
  })
);

// Mocking DOM elements
document.body.innerHTML = `
  <div id="weatherResult"></div>
`;
const resultDiv = document.getElementById('weatherResult');


describe('Weather App', () => {

    beforeEach(() => {
        fetch.mockClear();
        resultDiv.innerHTML = '';
    });

    test('should fetch and display weather for a valid city', async () => {
        await getWeather('London');
        expect(fetch).toHaveBeenCalledWith(expect.stringContaining('London'));
        expect(resultDiv.innerHTML).toContain('<h3>London</h3>');
        expect(resultDiv.innerHTML).toContain('<p>Clear</p>');
        expect(resultDiv.innerHTML).toContain('<p>Temperature: 15°C</p>');
    });

    test('should display an error for an invalid city', async () => {
        fetch.mockImplementationOnce(() => Promise.resolve({ ok: false }));
        await getWeather('InvalidCity');
        expect(resultDiv.innerHTML).toContain('<p>City not found</p>');
    });

    test('displayWeather function should correctly format the output', () => {
        const mockData = {
            name: 'Paris',
            main: { temp: 20 },
            weather: [{ main: 'Clouds' }]
        };
        displayWeather(mockData);
        expect(resultDiv.innerHTML).toBe(`
        <h3>Paris</h3>
        <p>Clouds</p>
        <p>Temperature: 20°C</p>
    `);
    });
});
