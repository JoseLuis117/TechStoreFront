module.exports = {
    testEnvironment: '@happy-dom/jest-environment',
    setupFiles: ['./jest.setup.js'],
    moduleNameMapper: {
        "^.+\\.svg$": "jest-svg-transformer",
        '\\.(css|less|sass|scss)$': 'identity-obj-proxy',
    }
};