
(function () {
    'use strict';
    angular
        .module('app.addeditBudget')
        .controller('addEditBudgetController', addEditBudgetController);

    /**@ INJECT */
    function addEditBudgetController(HTTP, Constants, $mdDialog, $stateParams, $element, $document, api, Dialog, $state) {

        //====================  Data   ====================//
        var vm = this;
        vm.UserInfoObj = Constants.getUserInfo();
        vm.UserTypes = Constants.getUserTypes();
        console.log("UserInfoObj", vm.UserInfoObj);
        // console.log("Obj", Obj);
        vm.BudgetObj = {};
        vm.ChartOfAccountLevels = Constants.GetChartOfAccountLevels();
        vm.SelectSeach = '';
        vm.BudgetObj.FinancialYearID = null;
        vm.chartOfAccountFilterObj = {
            "ChartOfAccountsID": null,
            "ChartOfAccountsCodeInteger": null,
            "ChartOfAccountsParentID": null,
            "ChartOfAccountsLevelInteger": null,
            "ChartOfAccountsBusinessID": null,
            "ChartOfAccountsIsCredited": null,
            "ChartOfAccountsIsDepreciated": null,
            "ChartOfAccountsDepreciationOfID": null,
            "ChartOfAccountsDepreciationPercentage": null,
            "ChartOfAccountsIsMonthlyDepreciation": null,
            "ChartOfAccountsLevelID": null,
            "SearchQuery": null,
            "Pagenumber": 1,
            "Pagesize": 1000
        }

        vm.Loading = false;


        vm.IsEdit = false;
        // var Obj = null;
        if ($stateParams.isedit != null && $stateParams.isedit != "" && $stateParams.isedit != false) {
            // var dataObj = JSON.parse($stateParams.dataobj);
            vm.BudgetObj = Constants.getObjByKey("BudgetDataObj");
            vm.IsEdit = true;
        }

        Init();

        function Init() {

            GetBudgetTypes();
            GetChartOfAccountLevels();
            GetFinancialYears(false);

            if (vm.IsEdit == true) {
                vm.BudgetObj = {
                    "FinancialYearID": null,
                    "BudgetTypeID": null,
                    "CompanyID": null,
                    "SegmentID": null,
                    "BudgetAddedBy": null,
                    "BudgetUpdatedBy": null,
                    "BudgetsList": [],
                    "ChartOfAccountsLevelID": null
                }

                //   {
                //     "ChartOfAccountsBudgetID": 1,
                //     "Budget": 1.0,
                //     "ChartOfAccountsID": 1,
                //     "ChartOfAccountsTitle": "sample string 1",
                //     "ChartOfAccountsCode": "sample string 2",
                //     "ChartOfAccountsLevelInteger": 1,
                //     "ChartOfAccountWithParentCode": "sample string 3",
                //     "BudgetStatus": true,
                //     "BudgetCode": "sample string 4",
                //     "BudgetDescription": "sample string 5"
                //   }

                // vm.BudgetObj.SelectedChartOfAccountsObj = {};
                // vm.BudgetObj.SelectedChartOfAccountsObj.ChartOfAccountsID = vm.BudgetObj.ChartOfAccountsID;
                // vm.BudgetObj.SelectedChartOfAccountsObj.ChartOfAccountsTitle = vm.BudgetObj.ChartOfAccountsTitle;
                // vm.BudgetObj.SelectedChartOfAccountsObj.ChartOfAccountsCode = vm.BudgetObj.ChartOfAccountsCode;
                // vm.BudgetObj.SelectedChartOfAccountsObj.ChartOfAccountWithParentCode = vm.BudgetObj.ChartOfAccountWithParentCode;
                // vm.DisplayedBudgetYearStart = new Date(vm.BudgetObj.BudgetYearStart)
                // vm.DisplayedBudgetYearEnd = new Date(vm.BudgetObj.BudgetYearEnd)

            } else {
                vm.BudgetObj = {
                    "FinancialYearID": null,
                    "BudgetTypeID": null,
                    "CompanyID": null,
                    "SegmentID": null,
                    "BudgetAddedBy": null,
                    "BudgetUpdatedBy": null,
                    "BudgetsList": [],
                    "ChartOfAccountsLevelID": null
                }
            }
            // $element.find('.demo-header-searchbox').on('keydown', function (ev) {
            //     ev.stopPropagation();
            // });
            vm.ChartOfAccountsearch = '';
            // GetChartOfAccountsForBudgetCreation();
        }



        // vm.GetChartOfAccountsForBudgetCreation = GetChartOfAccountsForBudgetCreation;
        // function GetChartOfAccountsForBudgetCreation() {

        //     HTTP.post(api.GetChartOfAccountsForBudgetCreation,
        //         { "ChartOfAccountsLevelInteger": vm.ChartOfAccountLevels.LEVEL_FIVE }
        //         , function (status, response) {
        //             if (status) {
        //                 vm.ChartOfAccountList = response.data;
        //             }
        //         });
        // }

        vm.closeDialog = closeDialog;
        function closeDialog() {
            $mdDialog.hide();
        }

        vm.AddEditOrDeleteChartOfAccountsBudget = AddEditOrDeleteChartOfAccountsBudget;
        function AddEditOrDeleteChartOfAccountsBudget() {
            vm.submitBtnActive = true;
            // vm.BudgetObj.ChartOfAccountsID = vm.BudgetObj.SelectedChartOfAccountsObj.ChartOfAccountsID;
            // vm.BudgetObj.ChartOfAccountsTitle = vm.BudgetObj.SelectedChartOfAccountsObj.ChartOfAccountsTitle;
            // vm.BudgetObj.ChartOfAccountsCode = vm.BudgetObj.SelectedChartOfAccountsObj.ChartOfAccountsCode;
            // vm.BudgetObj.ChartOfAccountWithParentCode = vm.BudgetObj.SelectedChartOfAccountsObj.ChartOfAccountWithParentCode;
            vm.BudgetObj.CompanyID = vm.UserInfoObj.CompanyID;
            vm.BudgetObj.SegmentID = vm.UserInfoObj.SegmentID;
            // vm.BudgetObj.BudgetYearEnd = Constants.dateformate(vm.DisplayedBudgetYearEnd);
            // vm.BudgetObj.BudgetYearStart = Constants.dateformate(vm.DisplayedBudgetYearStart);

            var Msg = "Budget is ";
            if (vm.IsEdit == false) {
                vm.BudgetObj.BudgetAddedBy = vm.UserInfoObj.AspNetUserID;
                Msg += "Added";
            } else {
                vm.BudgetObj.BudgetUpdatedBy = vm.UserInfoObj.AspNetUserID;
                Msg += "Edited";
            }
            Msg += " Successfully";
            console.log("BudgetObj", vm.BudgetObj);

            var IsFound = false;
            $.each(vm.ChartOfAccountList, function (i) {
                if (vm.ChartOfAccountList[i].BudgetSelected == true) {
                    vm.BudgetObj.BudgetsList.push(vm.ChartOfAccountList[i]);
                    IsFound = true;
                }
            });
            console.log("vm.BudgetObj.BudgetsList", vm.BudgetObj.BudgetsList)
            if (IsFound == true) {
                HTTP.post(api.AddEditOrDeleteChartOfAccountsBudget, vm.BudgetObj, function (status, response) {
                    vm.submitBtnActive = false;

                    if (status) {
                        // closeDialog()
                        Dialog.ok(Msg);
                        $state.reload();
                    }
                });
            }else{
                vm.submitBtnActive = false;
                Dialog.ok("Please select ledger to add budget.")
            }



        }

        vm.GetBudgetTypes = GetBudgetTypes;
        function GetBudgetTypes() {
            HTTP.get(api.GetBudgetTypes, function (status, response) {
                if (status) {
                    vm.BudgetTypeLsit = response.data;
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


        vm.GetChartOfAccountLevels = GetChartOfAccountLevels;
        function GetChartOfAccountLevels() {
            HTTP.get(api.GetChartOfAccountLevels, function (status, response) {
                if (status) {
                    vm.Levels = response.data;
                }
            })
        }




        vm.GetChartOfAccountsForBudgetCreation = GetChartOfAccountsForBudgetCreation;
        function GetChartOfAccountsForBudgetCreation() {

            // vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.chartOfAccount.ChartOfAccountsLevelID;

            // if (vm.chartOfAccount.ChartOfAccountsLevelID == vm.ChartOfAccountLevels.LEVEL_ONE) {
            //     vm.chartOfAccount.ChartOfAccountsParentID = -1;
            //     vm.chartOfAccount.ChartOfAccountsLevelInteger = -1;
            // }
            // if (IsEdit == false) {
            //     vm.chartOfAccount.ChartOfAccountsIsDepreciated = false;
            // }

            // { "ChartOfAccountsLevelInteger": vm.ChartOfAccountLevels.LEVEL_FIVE }

            // switch (vm.BudgetObj.ChartOfAccountsLevelID) {

            //     case vm.ChartOfAccountLevels.GROUPING:

            //         vm.BudgetObj.ChartOfAccountsParentID = -1;
            //         vm.BudgetObj.ChartOfAccountsLevelInteger = -1;
            //         vm.chartOfAccount.ChartOfAccountsLevelID = -1;
            //         break;

            //     case vm.ChartOfAccountLevels.LEVEL_ONE:

            //         vm.BudgetObj.ChartOfAccountsParentID = vm.ChartOfAccountLevels.GROUPING;
            //         vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.GROUPING;

            //         break;

            //     case vm.ChartOfAccountLevels.LEVEL_TWO:

            //         vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.LEVEL_ONE;

            //         break;

            //     case vm.ChartOfAccountLevels.LEVEL_THREE:

            //         vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.LEVEL_TWO;
            //         break;


            //     case vm.ChartOfAccountLevels.LEVEL_FOUR:

            //         vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.LEVEL_THREE;
            //         break;


            //     case vm.ChartOfAccountLevels.LEVEL_FIVE:

            //         vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.LEVEL_FOUR;
            //         break;

            //     default:
            //         break;
            // }

            vm.chartOfAccountFilterObj.ChartOfAccountsLevelID = vm.BudgetObj.ChartOfAccountsLevelID;
            vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.BudgetObj.ChartOfAccountsLevelID;
            vm.submitBtnActive = true;
            vm.ChartOfAccountList = []
            HTTP.get(api.GetChartOfAccountsForBudgetCreation
                + "?FinancialYearID=" + vm.BudgetObj.FinancialYearID
                + "&ChartOfAccountsLevelInteger=" + vm.BudgetObj.ChartOfAccountsLevelID
                , function (status, response) {
                if (status) {
                    // vm.BudgetObj.BudgetsList = response.data;
                    vm.submitBtnActive = false;
                    vm.ChartOfAccountList = response.data;

                    $.each(vm.ChartOfAccountList, function (i) {
                        vm.ChartOfAccountList[i].BudgetSelected = false;
                    });
                }
            })
        }





    



    }
})();