
(function () {
    'use strict';
    angular
        .module('app.CashBook')
        .controller('CashBookController', CashBookController);

    /**@ INJECT */
    function CashBookController(HTTP, Constants, $mdDialog, $element, $document, api, Dialog, $state) {

        // $rootScope.Uservalidation();
        //data
        var vm = this;
        vm.Count = 1;
        vm.CashBookID = 136;
        vm.IsLoadMore = true;
        vm.searchquery = null;
        vm.UserInfoObj = Constants.getUserInfo();
        vm.UserTypes = Constants.getUserTypes();
        vm.ChartOfAccountsearch = '';
        vm.SelectedChartOfAccount = {};
        // vm.SelectedChartOfAccount = null;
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
        Init();

        function Init() {
            $element.find('.demo-header-searchbox').on('keydown', function (ev) {
                ev.stopPropagation();
            });
            //vm.ShowAcntCode = false;
            // GetTrialBalanceReport(true, vm.StartDate, vm.EndDate);
            GET_LAST_CHILD_COA_BY_ID(vm.CashBookID);

        }

        vm.ExportToExcel = ExportToExcel;
        function ExportToExcel(tableId) {
            Constants.ExportToExcel(tableId, "CashBookReport", "Cash Book Report");

        }
        vm.Print = Print;
        function Print(tableId) {
            Constants.Print(tableId);

        }

        vm.GET_LAST_CHILD_COA_BY_ID = GET_LAST_CHILD_COA_BY_ID;
        function GET_LAST_CHILD_COA_BY_ID(coaid) {
            vm.BaseURL = api.GET_LAST_CHILD_COA_BY_ID + "?coaid=" + coaid;
            HTTP.get(vm.BaseURL, function (status, res) {
                if (status) {
                    vm.CashBookListFilter = res.data;
                }
            })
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


                    vm.CashBookList = [];




                    var Obj = {
                        "DebitAmount": 0,
                        "CreditAmount": 0,
                        "DebitVoucherNo": null,
                        "CreditVoucherNo": null,
                        "VoucherDate": null,
                        "DebitDesc": null,
                        "CreditDesc": null
                    }

                    var index = 0;
                    var lastEmptyDebitIndex = [];
                    var lastEmptyCreditIndex = [];

                    while (index < vm.Details.TransactionDetailsList.length) {

                        vm.TotalDr += vm.Details.TransactionDetailsList[index].DebitAmount;
                        vm.TotalCr += vm.Details.TransactionDetailsList[index].CreditAmount;

                        var element = vm.Details.TransactionDetailsList[index];



                        if (element.DebitAmount != 0) {

                            if (lastEmptyDebitIndex.length > 0) {


                                $.each(lastEmptyDebitIndex, function (i) {

                                    vm.CashBookList[lastEmptyDebitIndex[i]].DebitAmount = element.DebitAmount;
                                    vm.CashBookList[lastEmptyDebitIndex[i]].DebitVoucherNo = element.VoucherNumber;
                                    // vm.CashBookList[lastEmptyDebitIndex[i]].DebitDesc = element.level4 + " - " + element.level5;
                                    vm.CashBookList[lastEmptyDebitIndex[i]].DebitDesc = element.TransactionNarration;
                                    
                                    vm.CashBookList[lastEmptyDebitIndex[i]].DebitVoucherDate = element.VoucherDate;

                                    lastEmptyDebitIndex.splice(i, 1)
                                    return false;
                                });




                                // lastEmptyDebitIndex = null;
                            } else {
                                // Obj.DebitAmount = element.DebitAmount;
                                // Obj.DebitVoucherNo = element.VoucherNumber;
                                // Obj.DebitDesc = element.level4 + " - " + element.level5;

                                vm.CashBookList.push(
                                    {
                                        "TransactionDetailID": element.TransactionDetailID,
                                        "DebitAmount": element.DebitAmount,
                                        "CreditAmount": element.CreditAmount,
                                        "DebitVoucherNo": element.VoucherNumber,
                                        "CreditVoucherNo": null,
                                        // "DebitDesc": element.level4 + " - " + element.level5,
                                        "DebitDesc": element.TransactionNarration,
                                        
                                        "DebitVoucherDate": element.VoucherDate,
                                        "CreditDesc": null
                                    }
                                );
                                if (element.CreditAmount == 0) {

                                    // lastEmptyCreditIndex.push(vm.CashBookList.findIndex(item => item.TransactionDetailID == element.TransactionDetailID));


                                    $.each(vm.CashBookList, function (i) {
                                        if (element.TransactionDetailID == vm.CashBookList[i].TransactionDetailID) {
                                            // lastEmptyCreditIndex.push(vm.CashBookList.indexOf(element));
                                            lastEmptyCreditIndex.push(i);
                                            return false;
                                        }
                                    });

                                }
                            }

                        }

                        if (element.CreditAmount != 0) {
                            if (lastEmptyCreditIndex.length > 0) {



                                $.each(lastEmptyCreditIndex, function (i) {

                                    vm.CashBookList[lastEmptyCreditIndex[i]].CreditAmount = element.CreditAmount;
                                    vm.CashBookList[lastEmptyCreditIndex[i]].CreditVoucherNo = element.VoucherNumber;
                                    // vm.CashBookList[lastEmptyCreditIndex[i]].CreditDesc = element.level4 + " - " + element.level5;
                                    vm.CashBookList[lastEmptyCreditIndex[i]].CreditDesc = element.TransactionNarration;
                                    vm.CashBookList[lastEmptyCreditIndex[i]].CreditVoucherDate = element.VoucherDate;
                                    lastEmptyCreditIndex.splice(i, 1)
                                    return false;
                                });
                            } else {
                                vm.CashBookList.push(
                                    {
                                        "TransactionDetailID": element.TransactionDetailID,
                                        "DebitAmount": element.DebitAmount,
                                        "CreditAmount": element.CreditAmount,
                                        "DebitVoucherNo": null,
                                        "CreditVoucherNo": element.VoucherNumber,
                                        "DebitDesc": null,
                                        "CreditVoucherDate": element.VoucherDate,
                                        // "CreditDesc": element.level4 + " - " + element.level5
                                        "CreditDesc": element.TransactionNarration

                                    }
                                );
                                if (element.DebitAmount == 0) {
                                    // lastEmptyDebitIndex = vm.CashBookList.findIndex(item => item.TransactionDetailID == element.TransactionDetailID);
                                    // lastEmptyDebitIndex.push(vm.CashBookList.findIndex(item => item.TransactionDetailID == element.TransactionDetailID))
                                    // lastEmptyDebitIndex.push(vm.CashBookList.indexOf(element));

                                    $.each(vm.CashBookList, function (i) {
                                        if (element.TransactionDetailID == vm.CashBookList[i].TransactionDetailID) {
                                            // lastEmptyCreditIndex.push(vm.CashBookList.indexOf(element));
                                            lastEmptyDebitIndex.push(i);
                                            return false;
                                        }
                                    });
                                }
                            }

                        }










                        index++;

                    }


                }
            })
        }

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


        vm.Counter = Counter;
        function Counter(index) {
            console.log(index)
            vm.Count = vm.Count + 1;

            vm.Details.TransactionDetailsList[index].Count = angular.copy(vm.Count);
        }



    }
})();