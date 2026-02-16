(function() {
    'use strict';
    angular.module('app.BudgetReport', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider, msNavigationServiceProvider) {
        //State
        $stateProvider.state('app.budgetReport', {
            url: '/BudgetReport',
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/budget/budget-Report/budget-report.html',
                    controller: 'BudgetReportController as vm'
                }
            }
        });
    }

})();