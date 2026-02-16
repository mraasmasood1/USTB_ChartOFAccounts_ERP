(function() {
    'use strict';

    angular
        .module('app.auth.login-v2')
        .controller('LoginV2Controller', LoginV2Controller);

    /** @ngInject */
    function LoginV2Controller($rootScope, $state, api,Constants, $scope,firebaseService, $http, HTTP, $timeout, StorageService, localStorageService, APIDataParser, KeyService) {

        // $state.go('app.HomePage');
        //DATA
        var vm = this;
        $scope.Loading = false;
        $scope.dispError = false;

        $rootScope.adminDisplayPic = api.baseUrl + api.UploadedUserImagesUrl;



        vm.form = {
            'Email': '',
            'Password': ''
        };

        vm.PasswordType = 'password';
        //Method
        vm.validateLogin = validateLogin;
        vm.GetAccessTokken = GetAccessTokken;
        // vm.GetUserInfo = GetUserInfo;
         



        // if(Constants.getObjByKey("lue") != null && Constants.getObjByKey("lpw") != null ){
        //     vm.form.Email = Constants.getObjByKey("lue");
        //     vm.form.Password = Constants.getObjByKey("lpw");
        //     validateLogin();
        // }
        



        // Method Definations

        function validateLogin() {
            $scope.Loading = true;
            // ("app.HomePage");
            // $state.go('app.HomePage');
           GetAccessTokken();
        }


        /**
         * Get Access Tokken Function
         */

        function GetAccessTokken() {
            $scope.Loading = true;

            vm.tokkenKey = KeyService.getConstantsKey().TOKKEN_KEY;
           
        
            vm.BaseURL = api.baseUrl + 'Token';

            var reqParam = {
                'username': vm.form.Email,
                'password': vm.form.Password,
                'grant_type': "password"
            };

            HTTP.postToken(vm.BaseURL, reqParam, function(status, response) {
                if (status) {
                    StorageService.setItem(localStorageService, vm.tokkenKey, response.data, 'localStorage');
                    GetUserInfo();
                    // $state.go('app.HomePage');
                } else {
                    // Constants.setObjByKey("lue", null);
                    // Constants.setObjByKey("lpw", null);
                    vm.noRegistered = true;
                    $scope.Loading = false;
                    if (response.status == 400) {
                        $scope.dispError = true;
                        $scope.errorMsg = "Wrong Credentials!";
                        $scope.credentialsIcon = true;
                    }
                    if (response.status == 500) {
                        $scope.dispError = true;
                        $scope.errorMsg = "No Response From Server!";
                        $scope.serverIcon = true;
                    }

                    if (response.status == -1) {
                        $scope.dispError = true;
                        $scope.errorMsg = "Check Internet Connection!";
                        $scope.connectionIcon = true;
                    }
                }
            });

        }

        /**
         * Get User Info Function For UserID
         */

        function GetUserInfo() {


            // vm.UserInfoKey = KeyService.getConstantsKey().USER_INFO_KEY;

            vm.BaseURL =  api.UserInfo ;

            vm.tokkenKey = KeyService.getConstantsKey().TOKKEN_KEY;

            HTTP.get(vm.BaseURL, function(status, response) {
                if (status) {
                    StorageService.setItem(localStorageService, 'UserInfo', response.data, 'localStorage');
                    console.log('UserInfo',response.data);
                    // $state.go('app.chartOfAccounts');
                    // $state.go('app.TrialBalance');
                    window.location.replace("/chartOfAccounts");
                    // location.reload();/TrialBalance
                    // GetCampusAdminInfo(StorageService.getItem(localStorageService, vm.UserInfoKey).UserID, StorageService.getItem(localStorageService, vm.tokkenKey).access_token);

                } else {
                    $scope.Loading = false;
                    // console.log(response.data);
                }

            });

        }

    
 
    }
})();
 