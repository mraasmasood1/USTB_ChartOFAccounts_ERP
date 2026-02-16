(function() {
    'use strict';
    angular.module('app.HomePage', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider, msApiProvider, msNavigationServiceProvider) {
        //State
        $stateProvider.state('app.HomePage', {
            url: '/HomePage',
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/home-page/home-page.html',
                    controller: 'HomePageController as vm'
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