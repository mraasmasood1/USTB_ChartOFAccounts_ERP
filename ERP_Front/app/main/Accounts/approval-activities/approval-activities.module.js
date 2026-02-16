(function() {
    'use strict';

    angular
        .module('app.approvalactivities',[])
        .config(config);

    /** @ngInject */
    function config($stateProvider, msApiProvider, msNavigationServiceProvider) {
        $stateProvider.state('app.approvalactivities', {
            url: '/ApprovalActivities',
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/approval-activities/approval-activities.html',
                    controller: 'ApprovalActivitiesController as vm'
                }
            }
        });

        // Api
     

    

     
    }

})();