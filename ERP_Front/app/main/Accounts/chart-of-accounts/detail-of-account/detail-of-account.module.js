(function() {
    'use strict';
    angular.module('app.detailOfAccout', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider, msApiProvider, msNavigationServiceProvider) {
        //State
        $stateProvider.state('app.detailOfAccout', {
            url: '/detailOfAccout',
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/chart-of-accounts/detail-of-account/detail-of-account.html',
                    controller: 'DetailOfAccountController as vm'
                }
            }
        });

        // msNavigationServiceProvider.saveItem('businessEntities', {
        //     title: 'Business Entities',
        //     icon: 'icon-cog',
        //     state: 'app.detailOfAccout',
        //     weight: 2
        // });

    }

})();