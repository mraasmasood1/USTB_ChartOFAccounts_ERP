(function() {
    'use strict';

    angular
        .module('app.aboutcampusadmin')
        .controller('AboutCampusAdminController', AboutCampusAdminController);

    /** @ngInject */
    function AboutCampusAdminController($location,HTTP,Dialog, $rootScope, api, $http, $state, $mdDialog, $document, $scope, $mdSidenav, msUtils, StorageService, KeyService, localStorageService,APIDataParser) {

        $rootScope.Uservalidation();
        //=============== Data ===============//
        var vm = this;
        vm.ImageSrc = api.baseUrl + api.UploadedUserImagesUrl;
        vm.CampusAdminInfo = StorageService.getItem(localStorageService, KeyService.getConstantsKey().CAMPUS_ADMIN_INFO_KEY, 'localStorage');
      
     

        init();

        function init() {
           
        }


        vm.ChangePassword = ChangePassword;
        function ChangePassword(){
            console.log("ChangePasswordObj",vm.ChangePasswordObj);
            // var url = api.baseUrl + api.CustomChangePassword;
            var url =  api.ChangePassword;
            HTTP.post(url, vm.ChangePasswordObj, function (status, response) {
                if (status == true) {
                    Dialog.ok("Password Change Successfully");
                    $state.reload();
                }
                else {
                    Dialog.ok("Old Password is not correct");
                }
            })

        }

    }

})();