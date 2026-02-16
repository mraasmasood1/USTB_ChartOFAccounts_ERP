
(function () {
    'use strict';
    angular
        .module('app.ChequBookDetail')
        .controller('ChequBookDetailController', ChequBookDetailController);

    /**@ INJECT */
    function ChequBookDetailController(HTTP,  Constants,  api,$state) {

        // $rootScope.Uservalidation();
        //data
        var vm = this;

        Init();

        function Init() {
            vm.chqBookObj  = Constants.getObjByKey("chqBookObj")
            console.log("vm.chqBookObj",vm.chqBookObj);
            vm.TodayDate = new Date();
            vm.UserInfoObj = Constants.getUserInfo();
            vm.UserTypes = Constants.getUserTypes();
            vm.EndDate = new Date();
            vm.StartDate = new Date();
            vm.StartDate.setDate(vm.StartDate.getDate() - 90);
            vm.ChartOfAccountLevels = Constants.GetChartOfAccountLevels();
            GetChequeDetails();

        }

        vm.ExportToExcel = ExportToExcel;
        function ExportToExcel(tableId) {
            Constants.ExportToExcel(tableId, "TrialBalanceReport", "Trial Balance Report");

        }
        vm.Print = Print;
        function Print(tableId) {
            Constants.Print(tableId);
        }

     
 
        vm.GetChequeDetails = GetChequeDetails;
        function GetChequeDetails() {
            vm.IsLoading = true;
            var Url = api.GetChequeDetails
                + "?ChartOfAccountID=" + vm.chqBookObj.ChartOfAccountsID
                + "&ChequeNumber=" + vm.chqBookObj.ChequeNumber
                + "&ChequeBookID=" + vm.chqBookObj.ChequeBookID
                ;

            HTTP.get(Url, function (status, response) {
                vm.IsLoading = false;
                vm.ChequBookDetailList = response.data;
            })
        }




    }
})();