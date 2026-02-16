
(function () {
    'use strict';
    angular
        .module('app.ChequBook')
        .controller('ChequBookController', ChequBookController);

    /**@ INJECT */
    function ChequBookController(HTTP, Constants, $document, api, $state, $mdDialog) {

        // $rootScope.Uservalidation();
        //data
        var vm = this;

        Init();

        function Init() {
            vm.LvLFiveCoaObj2 = null;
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

        vm.AddEditChequBook = AddEditChequBook;
        function AddEditChequBook(ev, IsEdit, Obj) {
            Obj.IsEdit = IsEdit;
            $mdDialog.show({
                controller: 'AddEditChequBookDialogController',
                controllerAs: 'vm',
                templateUrl: 'app/main/Accounts/CashAndBankMngmnt/ChequBook/AddEditChequBook/AddEditChequBookDialog.html',
                parent: angular.element($document.body),
                targetEvent: ev,
                fullscreen: true,
                multiple: true,
                clickOutsideToClose: false,
                locals: {
                    event: ev,
                    Obj: Obj
                }
            });
        }


        vm.ExportToExcel = ExportToExcel;
        function ExportToExcel(tableId) {
            Constants.ExportToExcel(tableId, "TrialBalanceReport", "Trial Balance Report");

        }
        vm.Print = Print;
        function Print(tableId) {
            Constants.Print(tableId);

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


        vm.GoToDeatil = GoToDeatil;
        function GoToDeatil(obj) {
            Constants.setObjByKey("chqBookObj", obj)
            $state.go("app.ChequBookDetail")
        }
        vm.GetChequeBooks = GetChequeBooks;
        function GetChequeBooks() {
            vm.IsLoading = true;
            var Url = api.GetChequeBooks
                + "?ChartOfAccountID=" + (vm.LvLFiveCoaObj2 == null ? null : vm.LvLFiveCoaObj2.ChartOfAccountsID)
                + "&ChequeBookID=" + null
                + "&IsActive=" + vm.IsActive2;
                

            HTTP.get(Url, function (status, response) {
                vm.IsLoading = false;
                vm.ChequBookList = response.data;
            })
        }
        vm.Delete = Delete;
        function Delete(obj) {
            console.log("DelObj", obj);
            vm.IsLoading = true;
            var Url = api.AddOrDeleteChequeBook
                + "?ChequeBookID=" + obj.ChequeBookID
                // + "&EndDate=" + (obj.EndDate == null ? null : Constants.dateformate(obj.EndDate))
                + "&ChartOfAccountID=" + obj.ChartOfAccountsID
                + "&Description=" + obj.Description
                + "&FirstChequeNumber=" + obj.FirstChequeNumber
                + "&LastChequeNumber=" + obj.LastChequeNumber
                + "&IsActive=" + obj.IsActive
                + "&Status=" + false;

            HTTP.get(Url, function (status, response) {
                if (response.data == true) {
                    $state.reload();
                }
            })
        }




    }
})();