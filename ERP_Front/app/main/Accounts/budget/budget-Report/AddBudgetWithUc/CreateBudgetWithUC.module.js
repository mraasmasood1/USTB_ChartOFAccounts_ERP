(function () {
    'use strict';
    angular.module('app.CreateBudgetWithUC', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider, msNavigationServiceProvider) {
        //State
        $stateProvider.state('app.CreateBudgetWithUC', {
            url: '/CreateBudgetWithUC',
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/budget/budget-Report/AddBudgetWithUc/CreateBudgetWithUC.html',
                    controller: 'CreateBudgetWithUCController as vm'
                }
            }
        });
    }

})();