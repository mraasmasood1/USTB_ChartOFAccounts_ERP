
(function () {
    'use strict';
    angular
        .module('app.viewBudget')
        .controller('viewBudgetController', viewBudgetController);

    /**@ INJECT */
    function viewBudgetController(HTTP, Constants, $mdDialog, $element, $document, api, Dialog, $state) {

        // $rootScope.Uservalidation();
        //data
        var vm = this;
        vm.ChartOfAccountLevels = Constants.GetChartOfAccountLevels();
        vm.IsEdit = false;
        vm.UserInfoObj = Constants.getUserInfo();
        vm.UserTypes = Constants.getUserTypes();
        console.log("UserInfoObj", vm.UserInfoObj);
        vm.BudgetYearEndRange = new Date();
        vm.BudgetYearStartRange = new Date();
        vm.BudgetYearStartRange.setDate(vm.BudgetYearStartRange.getDate() - 30);
        Init();

        function Init() {
            vm.SelectedChartOfAccountsObj = {};
            vm.SelectedChartOfAccountsObj.ChartOfAccountsID = null;
            GetFinancialYears(false);

            $element.find('.demo-header-searchbox').on('keydown', function (ev) {
                ev.stopPropagation();
            });
            vm.ChartOfAccountsearch = '';
            vm.BudgetTypeID = null;
            GetBudgetTypes();
            // GetChartOfAccountLevels();
            GetChartOfAccountsBudget();
            GetChartOfAccountsAndLevels();

        }

        vm.LevelChanged = LevelChanged;
        function LevelChanged() {
            vm.SelectedChartOfAccountsObj = {};
            vm.SelectedChartOfAccountsObj.ChartOfAccountsID = null;
            vm.ChartOfAccountsearch = '';
            // vm.ChartOfAccountsLevelInteger = (vm.ChartOfAccountsLevelObj == null ? null : .ChartOfAccountsLevelInteger;
            // vm.ChartOfAccountsLevelID = vm.ChartOfAccountsLevelObj.ChartOfAccountsLevelID;
            GetChartOfAccountsAndLevels();
        }


        vm.AddEditBudget = AddEditBudget;
        function AddEditBudget(ev, IsEdit, Obj) {
            Obj.IsEdit = IsEdit;
            Obj.BudgetTypeLsit = vm.BudgetTypeLsit;
            Obj.ChartOfAccountLevelList = vm.ChartOfAccountLevelList;
            $mdDialog.show({
                controller: 'AddEditLedgerBalanceDialogController',
                controllerAs: 'vm',
                templateUrl: 'app/main/Accounts/LedgerBalance/AddEditLedgerBalanceDialog/AddEditLedgerBalanceDialog.html',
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

        vm.GetChartOfAccountsBudget = GetChartOfAccountsBudget;
        function GetChartOfAccountsBudget() {
            HTTP.get(api.GetChartOfAccountsBudget
                + "?FinancialYearID=" + vm.FinancialYearID
                // + "?BudgetYearStartRange=" + Constants.dateformate(vm.BudgetYearStartRange)
                // + "&BudgetYearEndRange=" + Constants.dateformate(vm.BudgetYearEndRange)
                + "&BudgetTypeID=" + vm.BudgetTypeID
                + "&ChartOfAccountsID=" + (vm.SelectedChartOfAccountsObj == null ? null : vm.SelectedChartOfAccountsObj.ChartOfAccountsID)
                + "&CompanyID=" + vm.UserInfoObj.CompanyID
                + "&SegmentID=" + vm.UserInfoObj.SegmentID
                + "&SearchQuery=" + null
                + "&Pagenumber=" + 1
                + "&Pagesize=" + 4000
                , function (status, response) {
                    if (status) {
                        vm.TotalBudget = 0;
                        vm.TotalActual_Balance = 0;
                        vm.BudgetList = response.data;
                    }
                });
        }

        vm.CalculateSum =CalculateSum;
        function CalculateSum(obj){
            vm.TotalBudget+= obj.Budget;
            vm.TotalActual_Balance+= obj.Actual_Balance;
        }

        vm.GetChartOfAccountsAndLevels = GetChartOfAccountsAndLevels;
        function GetChartOfAccountsAndLevels() {
            HTTP.post(api.GetChartOfAccountsAndLevels,
                { "ChartOfAccountsLevelInteger": vm.ChartOfAccountLevels.LEVEL_FIVE }
                , function (status, response) {
                    if (status) {
                        vm.ChartOfAccountList = response.data;
                    }
                });
        }

        // vm.GetChartOfAccountLevels = GetChartOfAccountLevels;
        // function GetChartOfAccountLevels() {
        //     HTTP.get(api.GetChartOfAccountLevels, function (status, response) {
        //         if (status) {
        //             vm.ChartOfAccountLevelList = response.data;
        //         }
        //     });
        // }

        vm.GetBudgetTypes = GetBudgetTypes;
        function GetBudgetTypes() {
            HTTP.get(api.GetBudgetTypes, function (status, response) {
                if (status) {
                    vm.BudgetTypeLsit = response.data;
                }
            });
        }

        vm.DeleteChartOfAccountsBudget = DeleteChartOfAccountsBudget;
        function DeleteChartOfAccountsBudget(obj, index) {

            Dialog.confirm("are you sure?", function (IsConfirm) {
                if (IsConfirm) {
                    obj.BudgetStatus = false;
                    HTTP.get(api.DeleteChartOfAccountsBudget 
                            + "?ChartOfAccountsBudgetID=" + obj.ChartOfAccountsBudgetID
                            + "&BudgetStatus=" + false
                        ,  function (status, response) {
                        if (status) {
                            vm.TotalBudget-= vm.BudgetList[index].Budget;
                            vm.TotalActual_Balance-= vm.BudgetList[index].Actual_Balance;
                            vm.BudgetList.splice(index, 1);
                            
                            Dialog.ok("Budget deleted");
                            // $state.reload();
                        }
                    });
                }
            })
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

        vm.Print = Print;
        function Print(tableId) {
            Constants.Print(tableId);

        }
    }
})();