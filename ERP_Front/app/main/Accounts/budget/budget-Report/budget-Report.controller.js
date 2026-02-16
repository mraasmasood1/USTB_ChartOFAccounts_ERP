
(function () {
    'use strict';
    angular
        .module('app.BudgetReport')
        .controller('BudgetReportController', BudgetReportController);

    /**@ INJECT */
    function BudgetReportController(HTTP, Constants, $mdDialog, $element, $document, api, Dialog, $state) {

        var vm = this;
        vm.IsEdit = false;
        vm.UserInfoObj = Constants.getUserInfo();
        vm.UserTypes = Constants.getUserTypes();
        console.log("UserInfoObj", vm.UserInfoObj);
        Init();

        function Init() {
            GetFinancialYears(false);
        }



        vm.GET_BudgetEstimation_List = GET_BudgetEstimation_List;
        function GET_BudgetEstimation_List() {

            console.log("GET_BudgetEstimation_List");
            HTTP.get(api.GET_BudgetEstimation_List
                + "?FYID=" + vm.FinancialYearID
                + "&searchQuery=" + null, function (status, response) {
                    if (status) {
                        // vm.TotalBudget = 0;
                        // vm.TotalActual_Balance = 0;
                        vm.BudgetEstimation = response.data;
                    }
                });
        }



        vm.FinanCialYear = [];

        vm.GetFinancialYears = GetFinancialYears;
        function GetFinancialYears(isCurrentYearOnly) {
            HTTP.get(api.GetFinancialYears + "?isCurrentYearOnly=" + isCurrentYearOnly, function (status, response) {
                if (status) {

                    vm.FinancialYear = response.data;
                    // vm.TransactionObj.FinancialYearID = response.data[0].FinancialYearID;
                }
            });
        }

        vm.AddEditOrDeleteChartOfAccountsBudget = AddEditOrDeleteChartOfAccountsBudget;
        function AddEditOrDeleteChartOfAccountsBudget() {

            vm.BudgetObj = {
                "FinancialYearID": null,
                "BudgetTypeID": null,
                "CompanyID": null,
                "SegmentID": null,
                "BudgetAddedBy": null,
                "BudgetUpdatedBy": null,
                "BudgetsList": []
            }

            vm.BudgetObj.BudgetsList = vm.BudgetList;

            vm.submitBtnActive = true;
            vm.BudgetObj.FinancialYearID = vm.FinancialYearID;
            vm.BudgetObj.BudgetTypeID = vm.BudgetTypeID;
            vm.BudgetObj.CompanyID = vm.UserInfoObj.CompanyID;
            vm.BudgetObj.SegmentID = vm.UserInfoObj.SegmentID;
            vm.BudgetObj.BudgetUpdatedBy = vm.UserInfoObj.AspNetUserID;
            var Msg = "Budget is Edited Successfully";

            console.log("BudgetObj", vm.BudgetObj);
            HTTP.post(api.AddEditOrDeleteChartOfAccountsBudget, vm.BudgetObj, function (status, response) {
                vm.submitBtnActive = false;

                if (status) {

                    Dialog.ok(Msg);
                    vm.IsEdit = false;
                }
            });

        }

        vm.AddBudgetWithUC = AddBudgetWithUC;
        function AddBudgetWithUC() {
            $state.go("app.CreateBudgetWithUC");
        }


    }
})();