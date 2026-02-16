
(function () {
    'use strict';
    angular
        .module('app.TrialBalance')
        .controller('TrialBalanceController', TrialBalanceController);

    /**@ INJECT */
    function TrialBalanceController(HTTP, Constants, $filter, api) {

        // $rootScope.Uservalidation();
        //data
        var vm = this;
        vm.IsLoadMore = true;
        vm.searchquery = null;
        vm.UserInfoObj = Constants.getUserInfo();
        vm.UserTypes = Constants.getUserTypes();

        vm.ConstantIDs = {
            "BALANCE_SHEET": 51,
            "INCOME_AND_EXP": 212
        }

        vm.TodayDate = new Date();
        console.log("UserInfoObj", vm.UserInfoObj);
        vm.EndDate = new Date();
        vm.StartDate = new Date();
        vm.Pagesize = null;
        vm.StartDate.setDate(vm.StartDate.getDate() - 30);
        Init();

        function Init() {
            vm.ShowAcntCode = false;

            GetCompaniesBySearchQueryAndCode(true);
        }

        vm.ExportToExcel = ExportToExcel;
        function ExportToExcel(tableId) {
            Constants.ExportToExcel(tableId, "TrialBalanceReport", "Trial Balance Report");
        }

        vm.Print = Print;
        function Print(tableId) {
            Constants.Print(tableId);

        }

        vm.Companies = [];
        vm.GetCompaniesBySearchQueryAndCode = GetCompaniesBySearchQueryAndCode;
        function GetCompaniesBySearchQueryAndCode(IsFirst) {
            vm.Pagenumber = 1;
            vm.Pagesize = 1000;
            vm.Companies = [];
            HTTP.get(api.GetCompaniesBySearchQueryAndCode
                + "?BusinessID=38"
                + "&SearchQuery=" + null
                + "&Pagenumber=" + vm.Pagenumber
                + "&Pagesize=" + vm.Pagesize
                , function (status, response) {
                    if (status) {
                        vm.Companies = response.data;
                        if (IsFirst) {
                            GetTrialBalanceReport(true, vm.StartDate, vm.EndDate);
                        }
                    }
                })
        }



        vm.GetTrialBalanceReport = GetTrialBalanceReport;
        function GetTrialBalanceReport(IsFirst, StartDate, EndDate) {
            vm.Company_ID_ListAsString = Constants.ArrayToString_CharacterSepearated((vm.CompanyID != null && vm.CompanyID.length > 0 ? vm.CompanyID : vm.Companies), ';', 'CompanyID');
            console.log("GetTrialBalanceReport")
            vm.IsLoading = true;
            if (IsFirst) {
                vm.TrialBalanceList = [];
                vm.Pagenumber = 1;
                vm.SlctdStartDate = vm.StartDate;
                vm.SlctdEndDate = vm.EndDate;
                vm.CreditAmountTotal = 0;
                vm.DebitAmountTotal = 0;
            }
            else {
                vm.Pagenumber++;
            }

            HTTP.get(api.GetTrialBalanceReport
                + "?StartDate=" + (vm.StartDate == null ? null : Constants.dateformate(vm.StartDate))
                + "&EndDate=" + (vm.EndDate == null ? null : Constants.dateformate(vm.EndDate))
                + "&SearchQuery=" + vm.searchquery
                + "&CompanyID=" + vm.Company_ID_ListAsString
                + "&Pagenumber=" + vm.Pagenumber
                + "&Pagesize=" + vm.Pagesize

                , function (status, response) {
                    vm.UniqueCompanyList = response.data.UniqueCompanyList;
                    if (IsFirst) {
                        
                        for (var i = 0; i < response.data.UniqueCompanyList.length; i++) {
                            vm.UniqueCompanyList[i].CreditAmountTotal = 0;
                            vm.UniqueCompanyList[i].DebitAmountTotal = 0;
                          
                        }
         
                    }
                    vm.IsLoading = false;
                    if (status) {
                        if (response.data.UniqueCOAList == null || response.data.UniqueCOAList.length == 0 || response.data.UniqueCOAList.length < vm.Pagesize) {
                            vm.IsLoadMore = false;
                        }
                      
                        for (var i = 0; i < response.data.UniqueCOAList.length; i++) {
                            response.data.UniqueCOAList[i].CreditAmountTotal = 0;
                            response.data.UniqueCOAList[i].DebitAmountTotal = 0;
                            for (var j = 0; j < response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList.length; j++) {

                                if (response.data.UniqueCOAList[i].GroupingID == vm.ConstantIDs.BALANCE_SHEET) {
                                    if ((response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].OpeningBalance + response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].DebitAmount - response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].CreditAmount) < 0) {
                                        vm.UniqueCompanyList[j].CreditAmountTotal = vm.UniqueCompanyList[j].CreditAmountTotal + (((response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].OpeningBalance + response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].DebitAmount) - (response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].CreditAmount * -1)))
                                        response.data.UniqueCOAList[i].CreditAmountTotal = response.data.UniqueCOAList[i].CreditAmountTotal + (((response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].OpeningBalance + response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].DebitAmount) - (response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].CreditAmount * -1)))
                                        // console.log(vm.UniqueCompanyList[i].CreditAmountTotal)
                                    }
                                }


                                if (response.data.UniqueCOAList[i].GroupingID == vm.ConstantIDs.INCOME_AND_EXP) {
                                    if ((response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].DebitAmount - response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].CreditAmount) < 0) {
                                        vm.UniqueCompanyList[j].CreditAmountTotal = vm.UniqueCompanyList[j].CreditAmountTotal + ((response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].DebitAmount - (response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].CreditAmount * -1)))
                                       response.data.UniqueCOAList[i].CreditAmountTotal =response.data.UniqueCOAList[i].CreditAmountTotal + ((response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].DebitAmount - (response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].CreditAmount * -1)))
                                        // console.log(vm.UniqueCompanyList[i].CreditAmountTotal)
                                    }
                                }


                                if (response.data.UniqueCOAList[i].GroupingID == vm.ConstantIDs.BALANCE_SHEET) {
                                    if ((response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].OpeningBalance + response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].DebitAmount - response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].CreditAmount) > 0) {
                                        vm.UniqueCompanyList[j].DebitAmountTotal += (((response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].OpeningBalance + response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].DebitAmount) - (response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].CreditAmount)))
                                        response.data.UniqueCOAList[i].DebitAmountTotal += (((response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].OpeningBalance + response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].DebitAmount) - (response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].CreditAmount)))
                                    }
                                }


                                if (response.data.UniqueCOAList[i].GroupingID == vm.ConstantIDs.INCOME_AND_EXP) {
                                    if ((response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].DebitAmount - response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].CreditAmount) > 0) {
                                        vm.UniqueCompanyList[j].DebitAmountTotal += ((response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].DebitAmount - (response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].CreditAmount)))
                                        response.data.UniqueCOAList[i].DebitAmountTotal += ((response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].DebitAmount - (response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].CreditAmount)))
                                    }
                                }


                                // vm.UniqueCompanyList[j].CreditAmountTotal += response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].CreditAmount;
                                // vm.UniqueCompanyList[j].DebitAmountTotal += response.data.UniqueCOAList[i].CompanyWiseTrialBalanceDataList[j].DebitAmount;
                               
                            }
                            vm.CreditAmountTotal += response.data.UniqueCOAList[i].CreditAmountTotal;
                            vm.DebitAmountTotal += response.data.UniqueCOAList[i].DebitAmountTotal;
                            vm.TrialBalanceList.push(response.data.UniqueCOAList[i]);
                            // vm.TrialBalanceList = $filter('orderBy')(vm.TrialBalanceList, ['CompanyID']);
                        }
                    }
                });
        }




    }
})();