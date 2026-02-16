
(function () {
    'use strict';
    angular
        .module('app.DepreciationCal')
        .controller('DepreciationCalController', DepreciationCalController);

    /**@ INJECT */
    function DepreciationCalController(HTTP, $stateParams, Constants, $filter, api) {

        // $rootScope.Uservalidation();
        //data
        var vm = this;

        Init();

        function Init() {

            vm.TodayDate = new Date();
            vm.UserInfoObj = Constants.getUserInfo();
            vm.UserTypes = Constants.getUserTypes();
            vm.EndDate = new Date();
            vm.StartDate = new Date();
            vm.StartDate.setDate(vm.StartDate.getDate() - 90);
            GetOperatingFixedAssetDepreciationReport();

        }

        vm.ExportToExcel = ExportToExcel;
        function ExportToExcel(tableId) {
            Constants.ExportToExcel(tableId, "TrialBalanceReport", "Trial Balance Report");

        }
        vm.Print = Print;
        function Print(tableId) {
            Constants.Print(tableId);

        }


        vm.GetOperatingFixedAssetDepreciationReport = GetOperatingFixedAssetDepreciationReport;
        function GetOperatingFixedAssetDepreciationReport() {
            vm.IsLoading = true;
            var Url = api.GetOperatingFixedAssetDepreciationReport
                + "?StartDate=" + (vm.StartDate == null ? null : Constants.dateformate(vm.StartDate))
                + "&EndDate=" + (vm.EndDate == null ? null : Constants.dateformate(vm.EndDate))
                ;

            HTTP.get(Url, function (status, response) {
                vm.IsLoading = false;
                vm.FixedAssetDepList = response.data;
            })
        }




    }
})();