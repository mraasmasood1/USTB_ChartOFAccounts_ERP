(function () {
    'use strict';

    angular
        .module('app.core')
        .factory('Constants', Constants);

    /** @ngInject */
    function Constants(KeyService, StorageService, localStorageService, api, Excel, $timeout) {

        return {


            covertWords: function (s) {
                var myappthos = ['', 'Thousand', 'Million', 'Billion', 'Trillion'];

                var myappdang = ['zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];

                var myapptenth = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];

                var myapptvew = ['Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
                s = s.toString();

                s = s.replace(/[\, ]/g, '');

                if (s != parseFloat(s)) return 'not a number';

                var query = s.indexOf('.');

                if (query == -1) query = s.length;

                if (query > 15) return 'too big';

                var n = s.split('');

                var str = '';

                var mjk = 0;

                for (var ld = 0; ld < query; ld++) {

                    if ((query - ld) % 3 == 2) {

                        if (n[ld] == '1') {

                            str += myapptenth[Number(n[ld + 1])] + ' ';

                            ld++;

                            mjk = 1;

                        }

                        else if (n[ld] != 0) {

                            str += myapptvew[n[ld] - 2] + ' ';

                            mjk = 1;

                        }

                    }

                    else if (n[ld] != 0) {

                        str += myappdang[n[ld]] + ' ';

                        if ((query - ld) % 3 == 0) str += 'Hundred ';

                        mjk = 1;

                    }



                    if ((query - ld) % 3 == 1) {

                        if (mjk) str += myappthos[(query - ld - 1) / 3] + ' ';

                        mjk = 0;

                    }

                }

                if (query != s.length) {

                    var dv = s.length;

                    str += 'point ';

                    for (var ld = query + 1; ld < dv; ld++) str += myappdang[n[ld]] + ' ';

                }
                return str.replace(/\s+/g, ' ');


            },



            /*
            *
            * GET SegmentID
            * 
            */

            getSegmentID: function () {
                return StorageService.getItem(localStorageService, "UserInfo").SegmentID;
            },

            /*
             *
             * GET CompanyID
             * 
             */

            getCompanyID: function () {
                return StorageService.getItem(localStorageService, "UserInfo").CompanyID;
            },

            /*
             *
             * GET BusinessID
             * 
             */

            getBusinessID: function () {
                return StorageService.getItem(localStorageService, "UserInfo").BusinessID;
            },


            // treeify: function(list, idAttr, parentAttr, childrenAttr) {

            //     if (!idAttr) idAttr = 'id';
            //     if (!parentAttr) parentAttr = 'parent';
            //     if (!childrenAttr) childrenAttr = 'children';

            //     var treeList = [];
            //     var lookup = {};
            //     list.forEach(function(obj) {
            //         lookup[obj[idAttr]] = obj;
            //         obj[childrenAttr] = [];
            //     });
            //     list.forEach(function(obj) {
            //         if (obj[parentAttr] != -1) {
            //             lookup[obj[parentAttr]][childrenAttr].push(obj);
            //         } else {
            //             treeList.push(obj);
            //         }
            //     });
            //     return treeList;

            // },



            treeify: function (list, idAttr, parentAttr, childrenAttr) {
                if (!idAttr) idAttr = 'id';
                if (!parentAttr) parentAttr = 'parent';
                if (!childrenAttr) childrenAttr = 'children';
                var treeList = [];
                var lookup = {};
                list.forEach(function (obj) {
                    lookup[obj[idAttr]] = obj;
                    obj[childrenAttr] = [];
                });
                list.forEach(function (obj) {
                    if (obj[parentAttr] != -1 && obj[parentAttr] != null) {
                        if (typeof lookup[obj[parentAttr]] != 'undefined') {
                            lookup[obj[parentAttr]][childrenAttr].push(obj);
                        }

                    } else {
                        treeList.push(obj);
                    }
                });
                return treeList;

            },

            /*
             *
             * GET CampusID
             * 
             */

            // getCampusID: function() {
            //     return StorageService.getItem(localStorageService, KeyService.getConstantsKey().CAMPUS_INFO_KEY).CampusID;
            // },

            // /*
            //  *
            //  * GET CampusInfo Obj
            //  * 
            //  */

            // getCampusInfo: function() {
            //     return StorageService.getItem(localStorageService, KeyService.getConstantsKey().CAMPUS_INFO_KEY);
            // },

            // /*
            //  *
            //  * GET CampusAdminID
            //  * 
            //  */

            // getCampusAdminID: function() {
            //     return StorageService.getItem(localStorageService, KeyService.getConstantsKey().CAMPUS_ADMIN_INFO_KEY).CampusAdminID;

            // },

            // /*
            //  *
            //  * GET Institute Info Obj
            //  * 
            //  */

            // getInstituteInfo: function() {
            //     return StorageService.getItem(localStorageService, KeyService.getConstantsKey().CAMPUS_ADMIN_INFO_KEY).InstituteInfoObj;

            // },

            // // 
            // /*
            //  *
            //  * GET Current BatchID
            //  * 
            //  */

            // getCurrentBatch: function() {
            //     return StorageService.getItem(localStorageService, KeyService.getConstantsKey().CURRENT_BATCH).BatchID;
            // },

            // /*
            //  *
            //  * GET TeacherID
            //  * 
            //  */

            // getTeacherID: function() {
            //     return StorageService.getItem(localStorageService, KeyService.getConstantsKey().SELECTED_TEACHER_INFO_KEY).TeacherID;
            // },

            // /*
            //  *
            //  * SET SELECTED EMPLOYEE IN LOCAL STORAGE
            //  * 
            //  */

            // setEmploye: function(employeObj) {
            //     StorageService.setItem(localStorageService, KeyService.getConstantsKey().EMPLOYEE_KEY, employeObj);
            // },

            // /*
            //  *
            //  * GET SELECTED EMPLOYEE 
            //  * 
            //  */

            // getEmploye: function() {
            //     return StorageService.getItem(localStorageService, KeyService.getConstantsKey().EMPLOYEE_KEY);
            // },
            /*
             *
             * GET DisplayPicture URL
             * 
             */

            getUserUrl: function (DisplayPicture) {
                return api.baseUrl + api.UploadedUserImagesUrl + DisplayPicture;
            },

            /*
             *
             * CONSOLE LOG
             * 
             */

            print: function (data) {
                console.log(data);
            },

            /*
             *
             * SET DATE FORMATE
             * 
             */

            dateformate: function (date) {
                return moment(date).format("YYYY-MM-DD");
            },

            /*
            *
            * SET TIME FORMATE
            * 
            */

            timeformate: function (time) {
                return moment(time).format('HH:mm:ss');
            },

            /*
            *
            * GET OBJ BY KEY
            * 
            */

            getObjByKey: function (key) {
                return StorageService.getItem(localStorageService, key);
            },

            /*
            *
            * SET OBJ BY KEY
            * 
            */

            setObjByKey: function (key, obj) {
                StorageService.setItem(localStorageService, key, obj, 'localStorage');
            },

            /*
            *
            * SET OBJ BY KEY
            * 
            */

            Roles: function () {
                return {
                    CampusAdmin: 1,
                    Employee: 6,
                }
            },

            Designations: function () {
                return {
                    AdminOffice: 1,
                    ExaminationController: 2,
                    ExamDataEntryOperator: 4,
                    Accountant: 9,
                    Director: 10,
                    Principle: 8
                }
            },


            GetChartOfAccountLevels: function () {
                return {
                    GROUPING: 1,
                    LEVEL_ONE: 2,
                    LEVEL_TWO: 3,
                    LEVEL_THREE: 4,
                    LEVEL_FOUR: 5,
                    LEVEL_FIVE: 6
                }
            },


            getUserInfo: function () {
                return StorageService.getItem(localStorageService, 'UserInfo');
            },
            ExportToExcel: function (tableId, fileName, Title) {
                fileName += "_" + moment(new Date()).format('DD-MM-YYYY');

                var tableDi = angular.element(tableId);

                angular.element(tableDi).table2excel({
                    exclude: ".noExl",
                    name: Title,
                    filename: fileName + ".xls",
                    fileext: ".xls",
                    exclude_img: true,
                    exclude_links: true,
                    exclude_inputs: true,
                    preserveColors: true
                });


            },
            Print: function (divName) {
                var divText = null;
                divText = document.getElementById(divName).outerHTML;
                var myWindow = window.open('', '', '');
                var doc = myWindow.document;
                doc.open();
                doc.write(divText);
                doc.close();

            },

            getUserTypes: function () {
                return {
                    PREPARER: 1,
                    REVIEWER: 2,
                    APPROVER: 3,
                    AUDIT: 4,
                    MASTER: 5,
                    SUPER_MASTER: 6
                }
            },

            JSONToCSVConvertor: function (JSONData, ReportTitle, ShowLabel, HeaderList, FooterList, IncludeColumnList, fileName) {
                //If JSONData is not an object then JSON.parse will parse the JSON string in an Object
                var arrData = typeof JSONData != 'object' ? JSON.parse(JSONData) : JSONData;

                var CSV = '';
                //Set Report title in first row or line
                // Add Header Rows
                for (var i = 0; i < HeaderList.length; i++) {
                    // , will add empty cells
                    // CSV +=  ',,,,';
                    CSV += HeaderList[i] + '\r\n';

                }
                // add a blank line
                CSV += '\r\n';

                //This condition will generate the Label/Header
                if (ShowLabel) {
                    var row = "";
                    var ColumnHeaderNameList = [];


                    //  for(var k =0; k< IncludeColumnList.length; k++){
                    //     row += IncludeColumnList[k].ColumnName + ','; 
                    // }

                    // for (var index in arrData[0]) {
                    //     ColumnHeaderNameList.push(index); 
                    // }



                    //// This loop will extract the label from 1st index of on array
                    for (var index in arrData[0]) {

                        var isValidColumn = false;
                        //Skip List Header Name and convert each value to string and comma-seprated
                        var ValidColumnName = null;
                        for (var k = 0; k < IncludeColumnList.length; k++) {
                            if (IncludeColumnList[k].ColumnPropertyName == index) {
                                isValidColumn = true;
                                ValidColumnName = IncludeColumnList[k].ColumnName;
                            }
                        }
                        if (isValidColumn == true) {
                            row += ValidColumnName + ',';
                            // row += index + ',';   
                        }
                        // to compare header name in body
                        ColumnHeaderNameList.push(index);
                    }
                    row = row.slice(0, -1);
                    //append Label row with line break
                    CSV += row + '\r\n';
                }

                //1st loop is to extract each row
                for (var i = 0; i < arrData.length; i++) {
                    // Skip Hidden Rows and add other Rows
                    if (arrData[i].IsVisibleInExcell == true || arrData[i].IsVisibleInExcell == null) {
                        var row = "";
                        var colindex = 0;
                        //2nd loop will extract each column and convert it in string comma-seprated
                        for (var index in arrData[i]) {
                            var isValidColumnData = false;
                            for (var k = 0; k < IncludeColumnList.length; k++) {
                                if (IncludeColumnList[k].ColumnPropertyName == ColumnHeaderNameList[colindex]) {
                                    isValidColumnData = true;
                                }
                            }
                            if (isValidColumnData == true) {
                                row += '"' + String(arrData[i][index]) + '",';
                            }
                            colindex++;
                        }

                        row.slice(0, row.length - 1);
                        //add a line break after each row
                        CSV += row + '\r\n';
                    }
                }

                if (CSV == '') {
                    alert("Invalid data");
                    return;
                }

                // Footer
                for (var i = 0; i < FooterList.length; i++) {
                    CSV += FooterList[i] + '\r\n';
                }
                CSV += '\r\n';


                //Generate a file name
                // var fileName = "MyReport_";
                //this will remove the blank-spaces from the title and replace it with an underscore
                fileName += ReportTitle.replace(/ /g, "_");

                //Initialize file format you want csv or xls
                // var uri = 'data:text/csv;charset=utf-8,' + escape(CSV);
                var uri = URL.createObjectURL(new Blob([CSV], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=utf-8" }));

                // Now the little tricky part.
                // you can use either>> window.open(uri);
                // but this will not work in some browsers
                // or you will not get the correct file extension    

                //this trick will generate a temp <a /> tag
                var link = document.createElement("a");
                link.href = uri;

                //set the visibility hidden so it will not effect on your web-layout
                link.style = "visibility:hidden";
                link.download = fileName + ".csv";

                //this part will append the anchor tag and remove it after automatic click
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            },

            AdmissionType: function () {
                return {
                    Pre: 1,
                    Regular: 2,
                    Short: 3,
                    Inquiry: 4,
                    Token: 5
                }
            },
            Categories: function () {
                return {
                    Intermediate: 1,
                    BachelorSemester: 3,
                    BachelorAnnual: 2,
                    Masters: 4,
                    PreparatoryExams: 5
                }
            },

            ChartOfAccountsIDs: function () {
                return {
                    BALANCE_SHEET: 51,
                    INCOME_AND_EXPENDITURE: 212
                }
            },

            InstallmentType: function () {
                return {
                    Token: 1,
                    Installment: 2
                }
            },
            ClearLocalStorageForChallansDetailModule: function () {
                this.setObjByKey("FinanceReportsDetailedDataCmpCode", null);
                this.setObjByKey("FinanceReportsDetailedDataSegCode", null);
                this.setObjByKey("FinanceReportsDetailedDataMonth", null);
                this.setObjByKey("FinanceReportsDetailedDataYear", null);
                this.setObjByKey("FinanceReportsDetailedDataStartdate", null);
                this.setObjByKey("FinanceReportsDetailedDataEnddate", null);
                this.setObjByKey("FinanceReportsDetailedDataApprovalHistoryType", null);
                this.setObjByKey("FinanceReportsDetailedDataOraclecamapignid", null);
                this.setObjByKey("FinanceReportsDetailedDataCategoryID", null);

                this.setObjByKey("FinanceReportsDetailedDataOracleprogramid", null);
                this.setObjByKey("FinanceReportsDetailedDataPaidflag", null);
                this.setObjByKey("FinanceReportsDetailedDataLeftflag", null);
                this.setObjByKey("FinanceReportsDetailedDataStruckoffflag", null);
                this.setObjByKey("FinanceReportsDetailedDataPart", null);
                this.setObjByKey("FinanceReportsDetailedDataChallanpart", null);
                this.setObjByKey("FinanceReportsDetailedDataShiftid", null);
                this.setObjByKey("FinanceReportsDetailedDataGenderid", null);
            },
            SaveExcellFile: function (tableDivId, filename) {
                var TodayDate = new Date();


                // var blob = new Blob([document.getElementById(tableDivId).innerHTML], {
                //     type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=utf-8"
                // });
                // saveAs( blob , filename + "_" + moment(TodayDate).format('DD-MM-YYYY')  + ".xls");





                // var s = atob(document.getElementById(tableDivId).innerHTML);

                // var buf = new ArrayBuffer(s.length);
                // var view = new Uint8Array(buf);
                // for (var i=0; i!=s.length; ++i) view[i] = s.charCodeAt(i) & 0xFF;


                // var blob = new Blob([buff], {
                //     type: ''
                // });

                // href = URL.createObjectURL(blob);






                var exportHref = Excel.tableToExcel('#' + tableDivId, 'WireWorkbenchDataExport');
                $timeout(function () { location.href = exportHref; }, 100);

            },
            s2ab: function (s) {
                var buf = new ArrayBuffer(s.length);
                var view = new Uint8Array(buf);
                for (var i = 0; i != s.length; ++i) view[i] = s.charCodeAt(i) & 0xFF;
                return buf;
            },


            ArrayToString_CharacterSepearated: function (arr, Character, columnName) {
                // Response String will a string containing all elements of array seperated by provided charecter
                // e.g: arr = [1,2,3] and Character = ';'   return string will be   ';1;2;3;'
                var CharacterSeparatedString = Character;
                // check if first index (all indexes) is of type Object
                if (this.isobjOfDataType(arr[0], 'Object')) {
                    for (var i = 0; i < arr.length; i++) {
                        for (var index in arr[i]) {
                            if (index == columnName) {
                                CharacterSeparatedString += String(arr[i][index]) + Character;
                            }
                        }
                    }
                } else {
                    $.each(arr, function (i) {
                        CharacterSeparatedString += arr[i] + Character;
                    });
                }




                return CharacterSeparatedString;

            },


            isobjOfDataType: function (obj, DataTypeName) {
                return !!obj && obj.constructor.toString().indexOf(DataTypeName) > -1;
            },

            ArrayToString_ByComparingId: function (arr, IdCharacter, IdcolumnName, IdcolumnValue, TitleCharacter, TitlecolumnName) {
                var IsIdcolumnValueIsArray = false;
                // var IsArrIsArray = false;
                // if(this.isobjOfDataType(arr, 'Array')){
                //     IsArrIsArray = true;
                // }
                if (this.isobjOfDataType(IdcolumnValue, 'Array')) {
                    IsIdcolumnValueIsArray = true;
                }
                if (IdcolumnValue != null && IdcolumnValue.length == 0) {
                    IdcolumnValue = null;
                }
                var retObj = {};
                retObj.IdString = "";
                retObj.TitleString = "";
                if (IdCharacter != null) {
                    retObj.IdString += IdCharacter;
                }


                if (this.isobjOfDataType(arr[0], 'Object')) {
                    for (var i = 0; i < arr.length; i++) {
                        var arrIdColumnValue = -9999;

                        for (var index in arr[i]) {

                            if (index == IdcolumnName) {
                                if (IsIdcolumnValueIsArray) {
                                    if (IdcolumnValue != null && IdcolumnValue.includes(arr[i][index])) {
                                        arrIdColumnValue = arr[i][index];
                                    }
                                } else {
                                    if (IdcolumnValue != null && arr[i][index] == IdcolumnValue) {
                                        arrIdColumnValue = arr[i][index];
                                    }
                                }

                            }
                            if (IdCharacter != null) {
                                if (index == IdcolumnName) {

                                    if (IdcolumnValue == null) {
                                        retObj.IdString += String(arr[i][index]) + IdCharacter;
                                    }
                                    else if (IsIdcolumnValueIsArray) {
                                        if ((IdcolumnValue.includes(arr[i][index]))) {
                                            retObj.IdString += String(arr[i][index]) + IdCharacter;
                                        }
                                    } else {
                                        if (arr[i][index] == IdcolumnValue) {
                                            retObj.IdString += String(arr[i][index]) + IdCharacter;
                                        }
                                    }
                                }
                            }
                            if (TitleCharacter != null && IdcolumnValue != null) {
                                if (index == TitlecolumnName) {
                                    if (IsIdcolumnValueIsArray) {
                                        if (IdcolumnValue.includes(arrIdColumnValue)) {
                                            retObj.TitleString += String(arr[i][index]) + TitleCharacter;
                                        }
                                    } else {
                                        if (arrIdColumnValue == IdcolumnValue) {
                                            retObj.TitleString += String(arr[i][index]) + TitleCharacter;
                                        }
                                    }
                                }
                            }
                        }
                    }

                } else {
                    $.each(arr, function (i) {
                        if (IdCharacter != null) {
                            // if (index == IdcolumnName   || IdcolumnValue == null  ) {

                            if (IdcolumnValue == null) {
                                retObj.IdString += String(arr[i]) + IdCharacter;
                                retObj.TitleString += String(arr[i]) + TitleCharacter;
                            }
                            else if (IsIdcolumnValueIsArray) {
                                if (IdcolumnValue != null && IdcolumnValue.includes(arr[i])) {
                                    retObj.IdString += String(arr[i]) + IdCharacter;
                                    retObj.TitleString += String(arr[i]) + TitleCharacter;
                                }
                            } else {
                                if (IdcolumnValue != null && arr[i] == IdcolumnValue) {
                                    retObj.IdString += String(arr[i]) + IdCharacter;
                                    retObj.TitleString += String(arr[i]) + TitleCharacter;
                                }
                            }
                            // }

                        }


                    });
                }
                if (retObj.TitleString != null && retObj.TitleString.length > 0) {
                    retObj.TitleString = retObj.TitleString.slice(0, retObj.TitleString.length - 1);

                }
                if (IdcolumnValue == null && TitleCharacter != null) {
                    retObj.TitleString = 'All';
                }
                return retObj;
            },


            ApprovalHistoryType: function () {
                return {
                    Student_Program_Change: 1,
                    InstallmentAmountRevision: 2,
                    StudentPackageRevision: 3,
                    StudentLeft: 4,
                    InstallmentDueDate: 6,
                    InstallmentFineWaveOff: 7,
                    InstallmentDiscount: 9,
                    StudentCampusChange: 10,
                    StudentStruckOff: 12,
                    InstallmentFineDiscount: 13
                }
            }

        }


    }
}());