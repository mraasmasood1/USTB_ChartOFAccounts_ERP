

(function () {
    'use strict';
    angular
        .module('app.FixedAssetsSchedule')
        .controller('FixedAssetsScheduleController', FixedAssetsScheduleController);

    /**@ INJECT */
    function FixedAssetsScheduleController(HTTP, Constants, $mdDialog, $element, $document, api, Dialog, $state) {

        // $rootScope.Uservalidation();
        //data
        var vm = this;
        vm.IsLoadMore = true;
        vm.searchquery = null;
        vm.UserInfoObj = Constants.getUserInfo();

        vm.UserTypes = Constants.getUserTypes();
        console.log("UserInfoObj", vm.UserInfoObj);
        vm.EndDate = new Date();
        vm.StartDate = new Date();
        vm.Pagesize = null;
        vm.FinancialID = null;
        vm.StartDate.setDate(vm.StartDate.getDate() - 30);
        Init();

        function Init() {

            // GetFixedAssetsScheduleReport(true, vm.StartDate, vm.EndDate);
            GetBusinessesBySearchQueryAndCode(true, null, null);
            GetFinancialYears();

        }

        vm.ExportToExcel = ExportToExcel;
        function ExportToExcel(tableId) {
            Constants.ExportToExcel(tableId, "TrialBalanceReport", "Trial Balance Report");

        }
        vm.Print = Print;
        function Print(tableId) {
            Constants.Print(tableId);

        }

        vm.TotalAfterAdditionAndDisposal = 0;
        vm.TotalOfOpeningBalance = 0;
        vm.TotalAddition = 0;
        vm.TotalDisposals = 0;
        vm.TotalOpeningDepreciation = 0;
        vm.TotalDepreciationExpense = 0;
        vm.TotalAccumulatedDepreciation = 0;
        vm.TotalOfNetBookValue = 0;

        vm.GetFixedAssetsScheduleReport = GetFixedAssetsScheduleReport;
        function GetFixedAssetsScheduleReport(CompanyID, FinancialYearID) {

            console.log("GetFixedAssetsScheduleReport")
            vm.IsLoading = true;
            // if (IsFirst) {
            //     vm.TrialBalanceList = [];
            //     vm.Pagenumber = 1;
            //     vm.CreditAmountTotal = 0;
            //     vm.DebitAmountTotal = 0;
            // }
            // else {
            //     vm.Pagenumber++;
            // }
            HTTP.get(api.GetFixedAssetsScheduleReport + "?CompanyID=" + CompanyID + "&FinancialYearID=" + FinancialYearID, function (status, response) {
                vm.IsLoading = false;
                if (status) {
                    if (response.data == null || response.data.length == 0 || response.data.length < vm.Pagesize) {
                        vm.IsLoadMore = false;
                    }

                    vm.FixedAssetsScheduleList = response.data;
                    for (var i = 0; i < vm.FixedAssetsScheduleList.length; i++) {
                        var FixedAssetsScheduleObj = vm.FixedAssetsScheduleList[i];

                        //vm.TotalAfterAdditionAndDisposal += (FixedAssetsScheduleObj.OpeningBalance + FixedAssetsScheduleObj.Additions) - FixedAssetsScheduleObj.Disposals
                        vm.TotalAddition += FixedAssetsScheduleObj.Additions;
                        vm.TotalDisposals += FixedAssetsScheduleObj.Disposals;
                        vm.TotalOfOpeningBalance += FixedAssetsScheduleObj.OpeningBalance;
                        vm.TotalOpeningDepreciation += FixedAssetsScheduleObj.OpeningDepreciation;
                        vm.TotalDepreciationExpense += FixedAssetsScheduleObj.DepreciationExpense;
                        vm.TotalAccumulatedDepreciation += FixedAssetsScheduleObj.AccumulatedDepreciation;



                        vm.TotalOfNetBookValue += ((FixedAssetsScheduleObj.OpeningBalance + FixedAssetsScheduleObj.Additions) -
                            FixedAssetsScheduleObj.Disposals)
                            -
                            (((FixedAssetsScheduleObj.OpeningDepreciation +
                                FixedAssetsScheduleObj.DepreciationExpense) -
                                FixedAssetsScheduleObj.AccumulatedDepreciation) * -1);

                        // vm.TotalOfNetBookValue += 
                        // (
                        //     (FixedAssetsScheduleObj.Disposals + FixedAssetsScheduleObj.OpeningBalance + FixedAssetsScheduleObj.Additions)
                        //    )
                        //     -
                        //     (
                        //         FixedAssetsScheduleObj.AccumulatedDepreciation + (FixedAssetsScheduleObj.OpeningDepreciation + FixedAssetsScheduleObj.DepreciationExpense) 
                        //     )
                        // vm.TotalAddition += FixedAssetsScheduleObj.Additions;
                        // vm.TotalAddition += FixedAssetsScheduleObj.Additions;
                    }

                    vm.TotalAfterAdditionAndDisposal = ((vm.TotalOfOpeningBalance + vm.TotalAddition) - vm.TotalDisposals);
                }
            });
        }


        vm.Business = [];
        vm.GetBusinessesBySearchQueryAndCode = GetBusinessesBySearchQueryAndCode;
        function GetBusinessesBySearchQueryAndCode(IsFirstCall, BusinessCodeInteger, SearchQuery) {

            if (IsFirstCall == true) {
                vm.Business = [];
                vm.Pagenumber = 1;
                vm.Pagesize = 10000000;
            } else {
                vm.Pagenumber = vm.Pagenumber + 1;
            }
            var Url = api.GetBusinessesBySearchQueryAndCode + "?BusinessCodeInteger=" + BusinessCodeInteger +
                "&SearchQuery=" + SearchQuery +
                "&Pagenumber=" + vm.Pagenumber +
                "&Pagesize=" + vm.Pagesize;

            HTTP.get(Url, function (status, response) {
                $.each(response.data, function (i) {
                    vm.Business.push(response.data[i]);
                })
            })
        }

        vm.Companies = [];
        vm.GetCompaniesBySearchQueryAndCode = GetCompaniesBySearchQueryAndCode;
        function GetCompaniesBySearchQueryAndCode(BusinessID, IsFirstCall) {

            if (IsFirstCall == true) {

                vm.Pagenumber = 1;
                vm.Pagesize = 200;
                vm.Companies = [];
            } else {
                vm.Pagenumber = vm.Pagenumber + 1;
            }
            HTTP.get(api.GetCompaniesBySearchQueryAndCode + "?BusinessID=" + BusinessID + "&SearchQuery=" + null + "&Pagenumber=" + vm.Pagenumber + "&Pagesize=" + vm.Pagesize, function (status, response) {
                if (status) {
                    $.each(response.data, function (i) {
                        vm.Companies.push(response.data[i]);
                    });
                }
            })
        }





        vm.FinanCialYear = [];
        vm.GetFinancialYears = GetFinancialYears;
        function GetFinancialYears() {
            var Url = api.GetFinancialYears + "?isCurrentYearOnly=" + false;

            HTTP.get(Url, function (status, response) {
                vm.FinanCialYear = response.data;
            })
        }


        // CalculateAsAt(FixedAssetsScheduleObj.OpeningBalance, FixedAssetsScheduleObj.Additions, FixedAssetsScheduleObj.Disposals)

        vm.CalculateAsAt = CalculateAsAt;
        function CalculateAsAt(OpeningBalance, Additions, Disposals) {
            var result = (OpeningBalance + Additions) - Disposals;
            return result
        }


        vm.CalculateNetBookValue = CalculateNetBookValue;
        function CalculateNetBookValue(OpeningBalance, Additions, Disposals, OpeningDepreciation, DepreciationExpense, AccumulatedDepreciation) {

            var result = ((OpeningBalance + Additions) -
                Disposals)
                -
                (((OpeningDepreciation +
                    DepreciationExpense) -
                    AccumulatedDepreciation) * -1);
            return result;


        }
    }
})();