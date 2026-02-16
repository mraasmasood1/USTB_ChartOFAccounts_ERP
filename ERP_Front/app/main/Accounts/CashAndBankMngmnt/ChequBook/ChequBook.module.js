(function() {
    'use strict';
    angular.module('app.ChequBook', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider) {
        //State
        $stateProvider.state('app.ChequBook', {
            url: '/ChequBook',
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/CashAndBankMngmnt/ChequBook/ChequBook.html',
                    controller: 'ChequBookController as vm'
                }
            }
        });


        // msNavigationServiceProvider.saveItem('ChequBook', {
        //     title: 'Depreciation Calculation',
        //     icon: 'icon-cog',
        //     state: 'app.ChequBook',
        //     weight: 4
        // });


    }

})();