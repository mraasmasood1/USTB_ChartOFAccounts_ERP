(function() {
    'use strict';

    angular.module('app.quick-panel')
        .controller('NotificationDetailDialogController', NotificationDetailDialogController);

    /** @ngInject */
    function NotificationDetailDialogController($mdDialog, api, NotificationObj, HTTP, event, StorageService, localStorageService, KeyService) {

        var vm = this;
        // Methods
        vm.closeDialog = closeDialog;
        vm.CampusAdminInfo = StorageService.getItem(localStorageService, KeyService.getConstantsKey().CAMPUS_ADMIN_INFO_KEY, 'localStorage');
        vm.notificationDetails = null;
        vm.userImageURL = api.baseUrl + api.UploadedUserImagesUrl;
        vm.campusAdminPostFilesURL = api.baseUrl + api.UploadedPostMediaURL;
        vm.NotificationObj = NotificationObj;

        vm.NotificationObj.AddedDateTime = new Date(vm.NotificationObj.AddedDateTime).toISOString();
        vm.percent = 0;
        if (vm.NotificationObj.TotalMarks != null && vm.NotificationObj.MarksObtained != null) {
            vm.percent = (vm.NotificationObj.MarksObtained / vm.NotificationObj.TotalMarks) * 100;
        }
        // | number : 1
        init();

        //--------- INIT --------//
        function init() {
            vm.BaseURL = api.baseUrl + api.GetNotificationDetailsByNotificationID + NotificationObj.NotificationID + "&notificationtypeid=" + NotificationObj.NotificationTypeID + "&userid=" + vm.CampusAdminInfo.CampusAdminID;
            GetNotificationDetailsByNotificationID(vm.BaseURL);
        }

        //--------- NOTIFICATION SEEN BY USER --------//
        function NotificationSeenByUserID() {
            vm.NotificationSeenByUserIDBaseURl = api.baseUrl + api.NotificationSeenByUserID + NotificationObj.NotificationID + "&userid=" + vm.CampusAdminInfo.CampusAdminID;
            HTTP.get(vm.NotificationSeenByUserIDBaseURl, function(status, response) {
                vm.loader = false;
                if (status) {} else {
                    console.log(response.data);
                }

            });
        }

        //--------- GET NOTIFICATION DETAILS  --------//
        function GetNotificationDetailsByNotificationID(baseURL) {
            vm.loader = true;
            HTTP.get(baseURL, function(status, response) {
                vm.loader = false;
                if (status) {
                    if (response.data != null) {
                        vm.notificationDetails = response.data;
                        if (!NotificationObj.IsSeen) {
                            NotificationSeenByUserID();
                        }

                    } else {
                        vm.message = "data not found";
                    }
                    vm.ShowActiviyLoader = false;
                } else {
                    console.log(response.data);
                }
            });
        }

        //--------- CLOSE DIALOG  --------//
        function closeDialog() {
            $mdDialog.hide();
        }


    }
})();