(function() {
    'use strict';
    angular.module('app.vouchers', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider, msApiProvider, msNavigationServiceProvider) {
        //State
        $stateProvider.state('app.vouchers', {
            url: '/vouchers',
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/vouchers/vouchers/vouchers.html',
                    controller: 'VouchersController as vm'
                }
            }
        });
        
        // msNavigationServiceProvider.saveItem('vouchers', {
        //     title: 'Vouchers',
        //     icon: 'icon-cog',
        //     state: 'app.vouchers',
        //     weight: 4
        // });

    }

})();