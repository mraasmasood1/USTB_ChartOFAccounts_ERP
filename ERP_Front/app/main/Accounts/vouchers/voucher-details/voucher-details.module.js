(function() {
    'use strict';
    angular.module('app.VoucherDetails', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider, msApiProvider, msNavigationServiceProvider) {
        //State
        $stateProvider.state('app.VoucherDetails', {
            url: '/VoucherDetails',
            params: { isedit: false },
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/vouchers/voucher-details/voucher-details.html',
                    controller: 'VouchersDetailsController as vm'
                }
            }
        });


        // $stateProvider.state('app.FixedAssetsSchedule', {
        //     url: '/FixedAssetsSchedule',
        //     views: {
        //         'content@app': {
        //             templateUrl: 'app/main/Accounts/Reports/FixedAssetSchedule/FixedAssetsSchedule.html',
        //             controller: 'FixedAssetsScheduleController as vm'
        //         }
        //     }
        // });
    }

})();