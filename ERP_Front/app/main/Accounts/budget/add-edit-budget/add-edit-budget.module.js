(function() {
    'use strict';
    angular.module('app.addeditBudget', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider, msNavigationServiceProvider) {
        //State
        $stateProvider.state('app.addeditBudget', {
            url: '/addeditBudget',
            params: { isedit: false },
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/budget/add-edit-budget/add-edit-budget.html',
                    controller: 'addEditBudgetController as vm'
                }
            }
        });
        
        // msNavigationServiceProvider.saveItem('LedgerBalance', {
        //     title: 'LedgerBalance',
        //     icon: 'icon-cog',
        //     state: 'app.viewBudget',
        //     weight: 4
        // });

    }

})();