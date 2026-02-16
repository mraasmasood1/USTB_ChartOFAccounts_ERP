(function() {
    'use strict';
    angular.module('app.currency', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider, msApiProvider, msNavigationServiceProvider) {
        //State
        $stateProvider.state('app.currency', {
            url: '/currency',
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/currency/currency.html',
                    controller: 'CurrencyController as vm'
                }
            }
        });
        // msNavigationServiceProvider.saveItem('currency', {
        //     title: 'Currency',
        //     icon: 'icon-cog',
        //     state: 'app.currency',
        //     weight: 1
        // });

    }

})();