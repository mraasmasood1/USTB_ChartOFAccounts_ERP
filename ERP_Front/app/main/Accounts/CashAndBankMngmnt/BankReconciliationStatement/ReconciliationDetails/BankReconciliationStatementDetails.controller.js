
(function () {
    'use strict';
    angular
        .module('app.BankReconciliationStatementDetails')
        .controller('BankReconciliationStatementDetailsController', BankReconciliationStatementDetailsController);

    /**@ INJECT */
    function BankReconciliationStatementDetailsController(HTTP, $scope, Constants, $mdDialog, $element, $document, api, Dialog, $state) {

        // $rootScope.Uservalidation();
        //data
        var vm = this;
        vm.IsEdit = false;
        console.log(Constants.getObjByKey("statementObj"));
        vm.StatementObjLS = Constants.getObjByKey("statementObj");
        vm.statementObj = {
            "ReconcilationDetailList": [
            ],
            "StartDate": null,
            "EndDate": null,
            "ReconcilationId": vm.StatementObjLS.ReconcilationId,
            "lvl5CoaId": null,
            "reconcilationTitle": null,
            "bankStatementBalance": null
        }
        vm.ChartOfAccountsID = 139;
        vm.IsLoadMore = true;
        vm.searchquery = null;
        vm.UserInfoObj = Constants.getUserInfo();
        vm.UserTypes = Constants.getUserTypes();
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
            "SearchQuery": null,
            "Pagenumber": 1,
            "Pagesize": 1000
        }
        // vm.ConstantIDs = {
        //     "BALANCE_SHEET": 51,
        //     "INCOME_AND_EXP": 212
        // }
        vm.TodayDate = new Date();
        console.log("UserInfoObj", vm.UserInfoObj);
        vm.EndDate = new Date();
        vm.StartDate = new Date();
        vm.Pagesize = null;
        vm.StartDate.setDate(vm.StartDate.getDate() - 30);
        vm.ChartOfAccountLevels = Constants.GetChartOfAccountLevels();
        Init();

        function Init() {
            //vm.ShowAcntCode = false;
            //  GET_LAST_CHILD_COA_BY_ID(vm.CashBookID);
            GetChartOfAccountByParentLevelID();
            GET_Reconciliation_Details(vm.StatementObjLS.ReconcilationId);
            GetTransactionDetails(vm.StatementObjLS.lvl5CoaId, (new Date(vm.StatementObjLS.StartDate)), (new Date(vm.StatementObjLS.EndDate)));
        }

        vm.ExportToExcel = ExportToExcel;
        function ExportToExcel(tableId) {
            Constants.ExportToExcel(tableId, "TrialBalanceReport", "Trial Balance Report");

        }
        vm.Print = Print;
        function Print(tableId) {
            Constants.Print(tableId);

        }

        // vm.GET_LAST_CHILD_COA_BY_ID = GET_LAST_CHILD_COA_BY_ID;
        // function GET_LAST_CHILD_COA_BY_ID(coaid) {
        //     vm.BaseURL = api.GET_LAST_CHILD_COA_BY_ID + "?coaid=" + coaid;
        //     HTTP.get(vm.BaseURL, function (status, res) {
        //         if (status) {
        //             vm.CashBookListFilter = res.data;
        //         }
        //     })
        // }



        vm.UpdateStatement = UpdateStatement;
        function UpdateStatement() {
            $scope.submitBtnActive = true;
            vm.statementObj.ReconcilationDetailList = angular.copy(vm.BankReconciliationList);
            $.each(vm.statementObj.ReconcilationDetailList, function (i) {
                vm.statementObj.ReconcilationDetailList[i].ReconciliationDate = Constants.dateformate(vm.statementObj.ReconcilationDetailList[i].ReconciliationDate);
            });

            vm.statementObj.StartDate = Constants.dateformate(vm.StartDate);
            vm.statementObj.EndDate = Constants.dateformate(vm.EndDate);

            // vm.statementObj.lvl5CoaId = vm.SelectedChartOfAccount.ChartOfAccountsID;
            console.log(vm.statementObj);
            HTTP.post(api.AddEditReconcilation, vm.statementObj, function (status, response) {
                if (status) {
                    Dialog.ok("Statement Updated Successfully");
                    vm.ShowAcntCode = false;
                }
            })
        }


        vm.DeleteDetails = DeleteDetails;
        function DeleteDetails(obj) {
            Dialog.confirm("Are you sure?", function (IsConfirm) {
                if (IsConfirm) {
                    var deleteobj = {

                        "ReconcilationDetailId": obj.ReconcilationDetailId,
                        "ReconcilationDetailStatus": false
                    }
                    HTTP.post(api.DeleteReconcilationDetail, deleteobj, function (status, res) {
                        if (status) {
                            $state.reload();
                            Dialog.ok("Deleted successfully");
                        }
                    })
                }
            });
        }





        vm.GetChartOfAccountByParentLevelID = GetChartOfAccountByParentLevelID;
        function GetChartOfAccountByParentLevelID() {




            // vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.LEVEL_FOUR;

            vm.chartOfAccountFilterObj.ChartOfAccountsParentID = vm.ChartOfAccountsID;


            HTTP.post(api.GetChartOfAccountsAndLevels, vm.chartOfAccountFilterObj, function (status, response) {
                if (status) {

                    vm.ChartOfAccountList = response.data;
                }
            })
        }

        vm.GET_Reconciliation_Details = GET_Reconciliation_Details;
        function GET_Reconciliation_Details(reconsId) {
            HTTP.get(api.GET_Reconciliation_Detail + reconsId, function (status, res) {
                if (status) {
                    vm.BankReconciliationList = res.data;
                }
            });
        }




        vm.GetTransactionDetails = GetTransactionDetails;
        function GetTransactionDetails(ChartOfAccountsID, StartDate, EndDate) {
            vm.Count = 0;
            vm.TotalOpeningBalance = 0;
            vm.TotalClosingBalance = 0;
            console.log(vm.SelectedChartOfAccount);
            vm.IsLoading = true;
            vm.BaseURL = api.GetTransactionDetails
                + "?TransactionID=" + null
                + "&ChartOfAccountsID=" + ChartOfAccountsID
                + "&SearchQuery=" + null
                + "&Pagenumber=" + 1
                + "&Pagesize=" + null
                + "&StartDate=" + Constants.dateformate(StartDate)
                + "&EndDate=" + Constants.dateformate(EndDate)
                + "&DateType=" + 1

            HTTP.get(vm.BaseURL, function (status, response) {
                if (status) {
                    vm.IsLoading = false;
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
                        vm.Details.TransactionDetailsList[i].Count = 0;
                        if (i == 0) {
                            vm.Details.TransactionDetailsList[i].AccumulateBalance = vm.TotalOpeningBalance + vm.Details.TransactionDetailsList[i].DebitAmount - vm.Details.TransactionDetailsList[i].CreditAmount;
                        } else {
                            vm.Details.TransactionDetailsList[i].AccumulateBalance = vm.Details.TransactionDetailsList[i - 1].AccumulateBalance + vm.Details.TransactionDetailsList[i].DebitAmount - vm.Details.TransactionDetailsList[i].CreditAmount;
                        }
                    });


                    vm.TotalClosingBalance = angular.copy(vm.TotalOpeningBalance + vm.TotalDr - vm.TotalCr);
                }
            })
        }

        vm.AddStatement = AddStatement
        function AddStatement() {
            $state.go("app.AddEditBankReconciliationStatement")
        }



        vm.CalculateTotal = CalculateTotal;
        function CalculateTotal() {

            vm.TotalOfReconciling = 0;
            $.each(vm.BankReconciliationList, function (i) {
                if (vm.BankReconciliationList[i].Amount != null) {
                    vm.TotalOfReconciling += parseInt(vm.BankReconciliationList[i].Amount);
                }

            });
            vm.statementObj.bankStatementBalance = 0;
            vm.statementObj.bankStatementBalance = vm.TotalClosingBalance + vm.TotalOfReconciling;
        }


    }
})();