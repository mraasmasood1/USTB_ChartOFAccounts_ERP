(function() {
    'use strict';
    angular.module('app.companyType', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider, msApiProvider, msNavigationServiceProvider) {
        //State
        $stateProvider.state('app.companyType', {
            url: '/companyType',
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/company-types/company-types.html',
                    controller: 'CompanyTypesController as vm'
                }
            }
        });
        // msNavigationServiceProvider.saveItem('companyType', {
        //     title: 'Company Types',
        //     icon: 'icon-cog',
        //     state: 'app.companyType',
        //     weight: 1
        // });

    }

})();