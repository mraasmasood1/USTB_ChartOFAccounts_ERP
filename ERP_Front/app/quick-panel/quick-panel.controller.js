(function() {
    'use strict';

    angular
        .module('app.quick-panel')
        .controller('QuickPanelController', QuickPanelController);

    /** @ngInject */
    function QuickPanelController(msApi, HTTP, StorageService, localStorageService, $document, $mdDialog, KeyService, api) {
        var vm = this;
        
        // Data
        vm.currentPage = 0;
        vm.date = new Date();
        vm.activityLoglst = [];
        vm.hideLoadMoreBtn = false;
        vm.activityPicturePath = api.baseUrl + api.UploadedUserImagesUrl;
        vm.icon = api.baseUrl + api.NotificationTypes;

        vm.settings = {
            notify: true,
            cloud: false,
            retro: true
        };

        // msApi.request('quickPanel.activities@get', {},
        //     // Success
        //     function(response) {
        //         vm.activities = response.data;
        //     }
        // );

        msApi.request('quickPanel.events@get', {},
            // Success
            function(response) {
                vm.events = response.data;
            }
        );

        msApi.request('quickPanel.notes@get', {},
            // Success
            function(response) {
                vm.notes = response.data;
            }
        );




        // Methods
        vm.getNotification = getNotification;
       
        vm.viewNotification = viewNotification;
        //////////
        init();

        function init() {
            vm.hideLoadMoreBtn = true;
             
        }

        function getNotification(baseURL) {

            vm.ShowActiviyLoader = true;
            HTTP.get(baseURL, function(status, response) {
                if (status) {

                    if (response.data.length == 0) {
                        vm.hideLoadMoreBtn = true;
                        vm.noMoreData = "no more activities";
                    } else {
                        vm.hideLoadMoreBtn = false;
                        vm.noMoreData = "";
                        for (var i = 0; i < response.data.length; i++) {

                            response.data[i].AddedDateTime = new Date(response.data[i].AddedDateTime).toISOString();

                            response.data[i].backgroundColor = new Object();

                            if (!response.data[i].IsSeen) {
                                response.data[i].backgroundColor = "#dee4ed";
                            } else {
                                response.data[i].backgroundColor = "white";
                            }

                            vm.activityLoglst.push(response.data[i]);
                        }
                    }
                    vm.ShowActiviyLoader = false;
                } else {
                    // $scope.Loading = false;
                    console.log(response.data);
                }
            });
        }

        function loadNextNotifications() {
            vm.currentPage = vm.currentPage + 1;
            vm.BaseURL = api.baseUrl + api.GetCampusAdminNotifications + vm.CampusAdminInfo.CampusAdminID + "&pagenumber=" + vm.currentPage + "&pagesize=" + api.pageSize;
            getNotification(vm.BaseURL);
        }

        function viewNotification(notificationObj, ev) {
            $mdDialog.show({
                controller: 'NotificationDetailDialogController',
                controllerAs: 'vm',
                templateUrl: 'app/quick-panel/tabs/notificationDetails/notification-detail-dialog.html',
                parent: angular.element($document.body),
                targetEvent: ev,
                fullscreen: true,
                clickOutsideToClose: true,
                locals: {
                    NotificationObj: notificationObj,
                    event: ev
                }
            });
        }
    }

})();