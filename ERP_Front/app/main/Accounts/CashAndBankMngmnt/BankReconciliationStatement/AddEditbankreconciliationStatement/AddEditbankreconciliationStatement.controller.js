
(function () {
    'use strict';
    angular
        .module('app.AddEditBankReconciliationStatement')
        .controller('AddEditBankReconciliationStatementController', AddEditBankReconciliationStatementController);

    /**@ INJECT */
    function AddEditBankReconciliationStatementController(HTTP, Constants, $mdDialog, $scope, $element, $document, api, Dialog, $state) {

        // $rootScope.Uservalidation();
        //data
        var vm = this;

        vm.ChartOfAccountsID = 139;
        vm.IsLoadMore = true;
        vm.searchquery = null;
        vm.UserInfoObj = Constants.getUserInfo();
        vm.UserTypes = Constants.getUserTypes();
        $scope.submitBtnActive = false;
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

        vm.statementObj = {
            "ReconcilationDetailList": [
            ],
            "StartDate": null,
            "EndDate": null,
            "ReconcilationId": null,
            "lvl5CoaId": null,
            "reconcilationTitle": null,
            "bankStatementBalance": null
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
            // GET_Reconciliation_List(-0);
            // AddRemoveRow(true, 0);

            vm.statementObj.ReconcilationDetailList.push(
                {
                    "ReconcilationDetailId": null,
                    "ReconciliationId": null,
                    "ReconciliationDescription": "Less amount debited by Bank but not entered in the cash book",
                    "ReconciliationDate": null,
                    "Amount": null,
                    "ReconcilationDetailAddedDateTime": null,
                    "ReconcilationDetailStatus": true
                }
            )




            vm.statementObj.ReconcilationDetailList.push(
                {
                    "ReconcilationDetailId": null,
                    "ReconciliationId": null,
                    "ReconciliationDescription": "Less amount deposited but not credited by Bank.",
                    "ReconciliationDate": null,
                    "Amount": null,
                    "ReconcilationDetailAddedDateTime": null,
                    "ReconcilationDetailStatus": true
                }
            )

            vm.statementObj.ReconcilationDetailList.push(
                {
                    "ReconcilationDetailId": null,
                    "ReconciliationId": null,
                    "ReconciliationDescription": "Add cheques issued erroneously in short / excess.",
                    "ReconciliationDate": null,
                    "Amount": null,
                    "ReconcilationDetailAddedDateTime": null,
                    "ReconcilationDetailStatus": true
                }
            )

            vm.statementObj.ReconcilationDetailList.push(
                {
                    "ReconcilationDetailId": null,
                    "ReconciliationId": null,
                    "ReconciliationDescription": "Add cheques issued but not presented into Bank.",
                    "ReconciliationDate": null,
                    "Amount": null,
                    "ReconcilationDetailAddedDateTime": null,
                    "ReconcilationDetailStatus": true
                }
            )

            vm.statementObj.ReconcilationDetailList.push(
                {
                    "ReconcilationDetailId": null,
                    "ReconciliationId": null,
                    "ReconciliationDescription": "Other",
                    "ReconciliationDate": null,
                    "Amount": null,
                    "ReconcilationDetailAddedDateTime": null,
                    "ReconcilationDetailStatus": true
                }
            )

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

        // vm.GET_Reconciliation_List = GET_Reconciliation_List;
        // function GET_Reconciliation_List(reconsId) {
        //     HTTP.get(api.GET_Reconciliation_List + "?reconsId=" + reconsId, function (status, res) {
        //         if (status) {
        //             vm.BankReconciliationList = res.dta;
        //         }
        //     });
        // }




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

        vm.AddRemoveRow = AddRemoveRow;
        function AddRemoveRow(IsAdd, Index) {
            if (IsAdd) {
                vm.statementObj.ReconcilationDetailList.push(
                    {
                        "ReconcilationDetailId": null,
                        "ReconciliationId": null,
                        "ReconciliationDescription": null,
                        "ReconciliationDate": null,
                        "Amount": null,
                        "ReconcilationDetailAddedDateTime": null,
                        "ReconcilationDetailStatus": true
                    }
                )
            } else {
                vm.statementObj.ReconcilationDetailList.splice(Index, 1);
            }

        }

        vm.AddEditReconcilation = AddEditReconcilation;
        function AddEditReconcilation() {
            $scope.submitBtnActive = true;

            $.each(vm.statementObj.ReconcilationDetailList, function (i) {
                vm.statementObj.ReconcilationDetailList[i].ReconciliationDate = Constants.dateformate(vm.statementObj.ReconcilationDetailList[i].ReconciliationDate);
            });

            vm.statementObj.StartDate = Constants.dateformate(vm.StartDate);
            vm.statementObj.EndDate = Constants.dateformate(vm.EndDate);

            vm.statementObj.lvl5CoaId = vm.SelectedChartOfAccount.ChartOfAccountsID;
            // vm.statementObj.reconcilationTitle = vm.SelectedChartOfAccount.ChartOfAccountsID;
            
            console.log(vm.statementObj);
            // HTTP.post(api.AddEditReconcilation, vm.statementObj, function (status, response) {
            HTTP.post(api.AddEditReconcilation, vm.statementObj, function (status, response) {
                if (status) {
                    Dialog.ok("Statement Added Successfully");
                    vm.ShowAcntCode = false;
                }
            })
        }

        // vm.TotalOpeningBalance = 0;
        // vm.TotalClosingBalance = 0;
        // vm.GetTransactionDetails = GetTransactionDetails;
        // function GetTransactionDetails(ChartOfAccountsID, StartDate, EndDate) {
        //     vm.IsLoading = true;
        //     vm.BaseURL = api.GetTransactionDetails
        //         + "?TransactionID=" + null
        //         + "&ChartOfAccountsID=" + ChartOfAccountsID
        //         + "&SearchQuery=" + null
        //         + "&Pagenumber=" + 1
        //         + "&Pagesize=" + null
        //         + "&StartDate=" + Constants.dateformate(StartDate)
        //         + "&EndDate=" + Constants.dateformate(EndDate)
        //         + "&DateType=" + 1

        //     HTTP.get(vm.BaseURL, function (status, response) {
        //         if (status) {
        //             vm.IsLoading = false;
        //             vm.Details = response.data;
        //             vm.TotalDr = 0;
        //             vm.TotalCr = 0;

        //             vm.TotalOpeningBalance = vm.Details.OpeningBalance
        //             if (vm.Details.TransactionDetailsList.length > 0) {

        //                 vm.TotalClosingBalance = angular.copy(vm.TotalOpeningBalance);
        //                 vm.Details.TransactionDetailsList[0].Balance = 0
        //             }

        //             $.each(vm.Details.TransactionDetailsList, function (i) {
        //                 vm.TotalDr += vm.Details.TransactionDetailsList[i].DebitAmount;
        //                 vm.TotalCr += vm.Details.TransactionDetailsList[i].CreditAmount;
        //                 if (i == 0) {
        //                     vm.Details.TransactionDetailsList[i].AccumulateBalance = vm.TotalOpeningBalance + vm.Details.TransactionDetailsList[i].DebitAmount - vm.Details.TransactionDetailsList[i].CreditAmount;
        //                 } else {
        //                     vm.Details.TransactionDetailsList[i].AccumulateBalance = vm.Details.TransactionDetailsList[i - 1].AccumulateBalance + vm.Details.TransactionDetailsList[i].DebitAmount - vm.Details.TransactionDetailsList[i].CreditAmount;
        //                 }
        //             });
        //         }
        //     })
        // }

        // vm.GetTrialBalanceReport = GetTrialBalanceReport;
        // function GetTrialBalanceReport(IsFirst, StartDate, EndDate) {

        //     console.log("GetTrialBalanceReport")
        //     vm.IsLoading = true;
        //     if (IsFirst) {
        //         vm.TrialBalanceList = [];
        //         vm.Pagenumber = 1;
        //         vm.CreditAmountTotal = 0;
        //         vm.DebitAmountTotal = 0;
        //         vm.SlctdStartDate = vm.StartDate;
        //         vm.SlctdEndDate = vm.EndDate;
        //     }
        //     else {
        //         vm.Pagenumber++;
        //     }
        //     // HTTP.get(api.GetTrialBalanceReport
        //     //     + "?StartDate=" + (vm.StartDate == null ? null : Constants.dateformate(vm.StartDate))
        //     //     + "&EndDate=" + (vm.EndDate == null ? null : Constants.dateformate(vm.EndDate))
        //     //     + "&SearchQuery=" + vm.searchquery
        //     //     + "&Pagenumber=" + vm.Pagenumber
        //     //     + "&Pagesize=" + vm.Pagesize
        //     //     , function (status, response) {
        //     //         vm.IsLoading = false;
        //     //         if (status) {
        //     //             if (response.data == null || response.data.length == 0 || response.data.length < vm.Pagesize) {
        //     //                 vm.IsLoadMore = false;
        //     //             }
        //     //             for (var i = 0; i < response.data.length; i++) {

        //     //                 if (response.data[i].GroupingID == vm.ConstantIDs.BALANCE_SHEET) {
        //     //                     if ((response.data[i].OpeningBalance + response.data[i].DebitAmount - response.data[i].CreditAmount) < 0) {
        //     //                         vm.CreditAmountTotal = vm.CreditAmountTotal + (((response.data[i].OpeningBalance + response.data[i].DebitAmount) - (response.data[i].CreditAmount * -1 )) )
        //     //                         console.log(vm.CreditAmountTotal)
        //     //                     }
        //     //                 }


        //     //                 if (response.data[i].GroupingID == vm.ConstantIDs.INCOME_AND_EXP) {
        //     //                     if ((response.data[i].DebitAmount - response.data[i].CreditAmount) < 0) {
        //     //                         vm.CreditAmountTotal = vm.CreditAmountTotal + ((response.data[i].DebitAmount - (response.data[i].CreditAmount * -1 )) )
        //     //                         console.log(vm.CreditAmountTotal)
        //     //                     }
        //     //                 }


        //     //                 if (response.data[i].GroupingID == vm.ConstantIDs.BALANCE_SHEET) {
        //     //                     if ((response.data[i].OpeningBalance + response.data[i].DebitAmount - response.data[i].CreditAmount) > 0) {
        //     //                         vm.DebitAmountTotal += (((response.data[i].OpeningBalance + response.data[i].DebitAmount) - (response.data[i].CreditAmount  )) )
        //     //                     }
        //     //                 }


        //     //                 if (response.data[i].GroupingID == vm.ConstantIDs.INCOME_AND_EXP) {
        //     //                     if ((response.data[i].DebitAmount - response.data[i].CreditAmount) > 0) {
        //     //                         vm.DebitAmountTotal += ((response.data[i].DebitAmount - (response.data[i].CreditAmount  )) )
        //     //                     }
        //     //                 }


        //     //                 // vm.CreditAmountTotal += response.data[i].CreditAmount;
        //     //                 // vm.DebitAmountTotal += response.data[i].DebitAmount;
        //     //                 vm.TrialBalanceList.push(response.data[i]);
        //     //             }

        //     //         }
        //         // });
        // }




        vm.CalculateTotal = CalculateTotal;
        function CalculateTotal() {

            vm.TotalOfReconciling = 0;
            $.each(vm.statementObj.ReconcilationDetailList, function (i) {
                if(vm.statementObj.ReconcilationDetailList[i].Amount != null)
                {
                    vm.TotalOfReconciling += parseInt(vm.statementObj.ReconcilationDetailList[i].Amount);
                }
                
            });
            vm.statementObj.bankStatementBalance = 0;
            vm.statementObj.bankStatementBalance = vm.TotalClosingBalance + vm.TotalOfReconciling;
        }

    }
})();