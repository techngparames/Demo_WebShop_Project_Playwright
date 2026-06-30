module.exports = {
  default: {
    require: [
      'hooks/*.js',
      'step-definitions/*.js'
    ],
    paths: [
      'features/ecommerce.feature'
    ],
    format: [
      'progress',
      'json:reports/cucumber-report.json'
    ],
    publishQuiet: true
  }
};