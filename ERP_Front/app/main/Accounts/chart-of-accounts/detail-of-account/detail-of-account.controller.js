(function () {
    'use strict';
    angular
        .module('app.detailOfAccout')
        .controller('DetailOfAccountController', DetailOfAccountController);

    /**@ INJECT */
    function DetailOfAccountController(HTTP, $rootScope, StorageService, localStorageService, Constants, KeyService, api, Dialog, $http, $state) {


        var vm = this;
        vm.ShowTransactionNumberColumn = false;
        Init();

        function Init() {
            vm.DateType = 1;
            // vm.AccountDetailObj = Constants.getObjByKey("ChartOfAccountsID");
            vm.ChartOfAccountsID = Constants.getObjByKey("ChartOfAccountsID")

            vm.TodayDate = new Date();
            vm.StartDateOfCurrentMonth = new Date();
            vm.StartDateOfCurrentMonth.setDate(vm.StartDateOfCurrentMonth.getDate() - 30);

            // vm.TodayDate = new Date();
            // vm.StartDateOfCurrentMonth = new Date(vm.TodayDate.getUTCFullYear(), (vm.TodayDate.getUTCMonth()), 1, "00", "00", "00");
           
            GetChartOfAccountsAndLevels();
            GetTransactionDetails(null,vm.ChartOfAccountsID , null, vm.StartDateOfCurrentMonth, vm.TodayDate);
        }

        vm.GetChartOfAccountsAndLevels = GetChartOfAccountsAndLevels;
        function GetChartOfAccountsAndLevels(){
            HTTP.post(api.GetChartOfAccountsAndLevels,{"ChartOfAccountsID" : vm.ChartOfAccountsID} , function (status, response) {
                if(response.data.length > 0){
                    vm.AccountDetailObj = response.data[0];
                }
               
            })
        }


        vm.TotalOpeningBalance = 0;
        vm.TotalClosingBalance = 0;
        vm.GetTransactionDetails = GetTransactionDetails;
        function GetTransactionDetails(TransactionID, ChartOfAccountsID, SearchQuery, StartDate, EndDate) {

            vm.BaseURL = api.GetTransactionDetails
                + "?TransactionID=" + TransactionID
                + "&ChartOfAccountsID=" + ChartOfAccountsID
                + "&SearchQuery=" + SearchQuery
                + "&Pagenumber=" + 1
                + "&Pagesize=" + null
                + "&StartDate=" + Constants.dateformate(StartDate)
                + "&EndDate=" + Constants.dateformate(EndDate)
                + "&DateType=" + vm.DateType

            HTTP.get(vm.BaseURL, function (status, response) {
                if (status) {
                    vm.Details = response.data;
                    vm.TotalDr = 0;
                    vm.TotalCr = 0;

                    vm.TotalOpeningBalance = vm.Details.OpeningBalance
                    if (vm.Details.TransactionDetailsList.length > 0) {
                        
                        
                        vm.Details.TransactionDetailsList[0].Balance = 0
                    }

                    $.each(vm.Details.TransactionDetailsList, function (i) {
                        vm.TotalDr += vm.Details.TransactionDetailsList[i].DebitAmount;
                        vm.TotalCr += vm.Details.TransactionDetailsList[i].CreditAmount;
                        if(i == 0){
                            vm.Details.TransactionDetailsList[i].AccumulateBalance = vm.TotalOpeningBalance + vm.Details.TransactionDetailsList[i].DebitAmount - vm.Details.TransactionDetailsList[i].CreditAmount;
                        }else{
                            vm.Details.TransactionDetailsList[i].AccumulateBalance = vm.Details.TransactionDetailsList[i - 1].AccumulateBalance + vm.Details.TransactionDetailsList[i].DebitAmount - vm.Details.TransactionDetailsList[i].CreditAmount;
                        }
                    });
                }
            })
        }

        vm.ExportToExcel = ExportToExcel;
        function ExportToExcel(tableId) {
            var fileName = "Chart_of_Accounts" + moment(vm.TodayDate).format('DD-MM-YYYY');

            var tableDi = angular.copy(angular.element('#PrintDiv'));
            tableDi.find(".Editbtn").remove()

            $(tableDi).table2excel({
                exclude: ".noExl",
                name: "Chart of Accounts",
                filename: fileName + ".xls",
                fileext: ".xls",
                exclude_img: true,
                exclude_links: true,
                exclude_inputs: true,
                preserveColors: true
            });
        }


    }
})();