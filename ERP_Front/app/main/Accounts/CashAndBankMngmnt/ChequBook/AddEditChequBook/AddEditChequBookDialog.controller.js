(function () {
    'use strict';

    angular
        .module('app.ChequBook')
        .controller('AddEditChequBookDialogController', AddEditChequBookDialogController);

    //====================  Inject   ====================//
    function AddEditChequBookDialogController(api,   Constants,  Obj, $state, $mdDialog, HTTP) {

       
        var vm = this;
        
        Init();
    
        function Init() {
            
            vm.TodayDate = new Date();
            vm.UserInfoObj = Constants.getUserInfo();
            vm.UserTypes = Constants.getUserTypes();
            vm.EndDate = new Date();
            vm.StartDate = new Date();
            vm.IsActive = true;
            vm.IsActive2 = true;
            vm.StartDate.setDate(vm.StartDate.getDate() - 90);
            vm.ChartOfAccountLevels = Constants.GetChartOfAccountLevels();
            //  GetChequBook();
             GetChartOfAccountsAndLevels(null, null, vm.ChartOfAccountLevels.LEVEL_FIVE);
           
        }

        vm.closeDialog = closeDialog;
        function closeDialog() {
            $mdDialog.hide();
        }


        vm.GetChartOfAccountsAndLevels = GetChartOfAccountsAndLevels;
        function GetChartOfAccountsAndLevels(SearchQuery, ParentCharOfAccountID, LevelID) {
            var reqObj = {};
            reqObj.SearchQuery = SearchQuery;
            reqObj.ChartOfAccountsLevelInteger = LevelID;
            reqObj.ChartOfAccountsParentID = 139; // 139 cash at bank

            HTTP.post(api.GetChartOfAccountsAndLevels, reqObj, function (status, response) {
                if (response.data == null) {
                } else {
                    vm.FiveChartOfAccountList = response.data;


                }
            });

        }

        vm.AddOrDeleteChequeBook = AddOrDeleteChequeBook;
        function AddOrDeleteChequeBook() {
            console.log("okokokok");
            vm.IsAddLoading = true;
            var Url = api.AddOrDeleteChequeBook
                + "?ChequeBookID=" + vm.ChequeBookID
                // + "&EndDate=" + (vm.EndDate == null ? null : Constants.dateformate(vm.EndDate))
                + "&ChartOfAccountID=" + vm.LvLFiveCoaObj.ChartOfAccountsID
                + "&Description=" + vm.Description
                + "&FirstChequeNumber=" + vm.FirstChequeNumber
                + "&LastChequeNumber=" + vm.LastChequeNumber
                + "&IsActive=" + vm.IsActive
                + "&Status=" + true;

            HTTP.get(Url, function (status, response) {
                vm.IsAddLoading = false;
               if(response.data == true){
                   $state.reload();
               }
            })
        }

      

    }
})();