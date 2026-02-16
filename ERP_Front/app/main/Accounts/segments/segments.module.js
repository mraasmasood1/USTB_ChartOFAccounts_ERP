(function() {
    'use strict';
    angular.module('app.segments', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider, msApiProvider, msNavigationServiceProvider) {
        //State
        $stateProvider.state('app.segments', {
            url: '/segments',
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/segments/segments.html',
                    controller: 'SegmentsController as vm'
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