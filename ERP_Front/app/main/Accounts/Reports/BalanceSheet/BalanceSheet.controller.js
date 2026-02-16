
(function () {
    'use strict';
    angular
        .module('app.FixedAssetsSchedule')
        .controller('BalanceSheetReportController', BalanceSheetReportController);

    /**@ INJECT */
    function BalanceSheetReportController(HTTP, $stateParams, Constants, $filter, api) {

        // $rootScope.Uservalidation();
        //data
        var vm = this;
        vm.TodayDate = new Date();
        vm.IsLoadMore = true;
        vm.searchquery = null;
        vm.UserInfoObj = Constants.getUserInfo();

        vm.UserTypes = Constants.getUserTypes();
        console.log("UserInfoObj", vm.UserInfoObj);
        vm.EndDate = new Date();
        vm.StartDate = new Date();
        vm.Pagesize = null;
        vm.SelectedFinIDList = null;
        vm.StartDate.setDate(vm.StartDate.getDate() - 30);
        Init();

        function Init() {

            // GetFixedAssetsScheduleReport(true, vm.StartDate, vm.EndDate);
            // vm.ID = Constants.ChartOfAccountsIDs().BALANCE_SHEET;
            vm.ID = $stateParams.ChartOfAccountModId;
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



        vm.BalanceSheet = [];
        vm.NewBalanceSheet = [];
        vm.CustomeObj = {
            "Title": null,
            "List": [],
            "TotalAmount": 0
        }

        function PopulateFyList(FyId, Amount) {
            for (var j = 0; j < vm.SelectedFinIDList.length; j++) {
                if (FyId == vm.SelectedFinIDList[j].FinancialYearID) {

                    vm.TotalFyList[j] = (vm.TotalFyList[j] + parseInt(Amount));
                    vm.ResList[vm.ResList.length - 1].FyList[j] = (vm.ResList[vm.ResList.length - 1].FyList[j] + parseInt(Amount));
                    vm.ResList[vm.PreLvl1Index].FyList[j] = (vm.ResList[vm.PreLvl1Index].FyList[j] + parseInt(Amount));
                    vm.ResList[vm.PreLvl2Index].FyList[j] = (vm.ResList[vm.PreLvl2Index].FyList[j] + parseInt(Amount));
                }
            }
        }
        function IntializeResList(Lvl, Obj) {
            if (Lvl == 1) {
                vm.ResList.push({
                    "BgClr": 'grey',
                    "Title": Obj.Level1COATitle,
                    "FyList": angular.copy(vm.FyList)
                })
                vm.PreLvl1Index = vm.ResList.length - 1;
            }

            if (Lvl == 1 || Lvl == 2) {
                vm.ResList.push({
                    "BgClr": 'lightblue',
                    "Title": Obj.Level2COATitle,
                    "FyList": angular.copy(vm.FyList)
                })
                vm.PreLvl2Index = vm.ResList.length - 1;
            }
            if (Lvl == 1 || Lvl == 2 || Lvl == 3) {
                vm.ResList.push({
                    "BgClr": '',
                    "Title": Obj.Level3COATitle,
                    "FyList": angular.copy(vm.FyList)
                })
            }
        }

        vm.FinancialYearWithSum = [];
        vm.GetBalanceSheetAndIncomeExpenditureReport = GetBalanceSheetAndIncomeExpenditureReport;
        function GetBalanceSheetAndIncomeExpenditureReport(ChartOfAccountID, FinancialYearID) {
            vm.ResList = [];

            vm.FyListForHead = [];
            vm.FyList = [];
            vm.TotalFyList = [];
            for (var i = 0; i < ((vm.SelectedFinIDList == null || vm.SelectedFinIDList == '' || vm.SelectedFinIDList.length == 0) ? vm.FinanCialYear.length : vm.SelectedFinIDList.length); i++) {
                vm.FyList.push(0);
                vm.TotalFyList.push(0);
                vm.FyListForHead.push(((vm.SelectedFinIDList == null || vm.SelectedFinIDList == '' || vm.SelectedFinIDList.length == 0) ? vm.FinanCialYear[i].FinancialYearStartDate : vm.SelectedFinIDList[i].FinancialYearStartDate));
            }
            vm.IsLoading = true;
            HTTP.get(api.GetBalanceSheetAndIncomeExpenditureReport
                + "?ChartOfAccountID=" + ChartOfAccountID
                + "&FinancialYearID=" + Constants.ArrayToString_CharacterSepearated(vm.SelectedFinIDList, ";", 'FinancialYearID'),
                function (status, response) {
                    if (status) {

                        vm.IsLoading = false;
                        response.data = $filter('orderBy')(response.data, ['Level1COAID', 'Level2COAID', 'Level3COAID', 'FinancialYearID'])
                        var PreLvl1Id = null;
                        vm.PreLvl1Index = 0;
                        var PreLvl2Id = null;
                        var PreLvl3Id = null;
                        vm.PreLvl2Index = 1;
                        vm.PreLvl3Index = 2;
                        for (var i = 0; i < response.data.length; i++) {
                            if (i == 0 || PreLvl1Id != response.data[i].Level1COAID) {
                                IntializeResList(1, response.data[i]);
                                PopulateFyList(response.data[i].FinancialYearID, response.data[i].TotalAmount);

                                PreLvl1Id = response.data[i].Level1COAID;
                                // vm.PreLvl1Index = i;
                                PreLvl2Id = response.data[i].Level2COAID;
                                PreLvl3Id = response.data[i].Level3COAID;
                                // vm.PreLvl2Index = i + 1;

                            } else {
                                if (PreLvl2Id != response.data[i].Level2COAID) {
                                    IntializeResList(2, response.data[i])
                                    PopulateFyList(response.data[i].FinancialYearID, response.data[i].TotalAmount);
                                    PreLvl2Id = response.data[i].Level2COAID;
                                    PreLvl3Id = response.data[i].Level3COAID;
                                    // vm.PreLvl2Index = i;
                                } else {
                                    if (PreLvl3Id != response.data[i].Level3COAID) {
                                        IntializeResList(3, response.data[i])
                                        PopulateFyList(response.data[i].FinancialYearID, response.data[i].TotalAmount);
                                        PreLvl3Id = response.data[i].Level3COAID;
                                    }
                                    else {
                                        PopulateFyList(response.data[i].FinancialYearID, response.data[i].TotalAmount);
                                    }

                                }
                            }
                        }
                        console.log("vm.ResList => ", vm.ResList);
                    }
                })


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




    }
})();