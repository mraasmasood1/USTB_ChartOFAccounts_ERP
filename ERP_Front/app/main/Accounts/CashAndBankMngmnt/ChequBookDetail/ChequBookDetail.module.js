(function() {
    'use strict';
    angular.module('app.ChequBookDetail', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider) {
        //State
        $stateProvider.state('app.ChequBookDetail', {
            url: '/ChequBookDetail',
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/CashAndBankMngmnt/ChequBookDetail/ChequBookDetail.html',
                    controller: 'ChequBookDetailController as vm'
                }
            }
        });


        // msNavigationServiceProvider.saveItem('ChequBookDetail', {
        //     title: 'Depreciation Calculation',
        //     icon: 'icon-cog',
        //     state: 'app.ChequBookDetail',
        //     weight: 4
        // });


    }

})();