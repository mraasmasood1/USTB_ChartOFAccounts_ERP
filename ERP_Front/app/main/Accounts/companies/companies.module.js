(function() {
    'use strict';
    angular.module('app.companies', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider, msApiProvider, msNavigationServiceProvider) {
        //State
        $stateProvider.state('app.companies', {
            url: '/companies',
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/companies/companies.html',
                    controller: 'CompaniesController as vm'
                }
            }
        });
        // msNavigationServiceProvider.saveItem('HomePage', {
        //     title: 'Business & Companies',
        //     icon: 'icon-cog',
        //     state: 'app.HomePage',
        //     weight: 1
        // });

    }

})();