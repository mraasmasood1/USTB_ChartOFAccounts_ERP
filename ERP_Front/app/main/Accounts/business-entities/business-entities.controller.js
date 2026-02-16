(function () {
    'use strict';
    angular
        .module('app.businessEntities')
        .controller('BusinessEntitiesController', BusinessEntitiesController);

    /**@ INJECT */
    function BusinessEntitiesController(HTTP, $rootScope, StorageService, localStorageService,Constants, KeyService, api, Dialog, $http, $state) {

        // $rootScope.Uservalidation();
        //data
        var vm = this;
    
        Init();

        function Init() {
            // vm.CampusInfo = StorageService.getItem(localStorageService, 'CampusInfo');
        
        }

        // vm.Print = Print;
        // function Print(divName) {
        //     var divText = null;
        //     divText = document.getElementById(divName).outerHTML;
        //     var myWindow = window.open('', '', '');
        //     var doc = myWindow.document;
        //     doc.open();
        //     doc.write(divText);
        //     doc.close();
        // }
        // vm.ExportToExcel = ExportToExcel;
        // function ExportToExcel(tableId) {

        //     var exportHref = Excel.tableToExcel(tableId, 'WireWorkbenchDataExport');
        //     $timeout(function () { location.href = exportHref; }, 100);
        // }


        vm.postSomthing = postSomthing;
        function postSomthing() {
            // var url = api.baseUrl + api.AddStudentTypeIDByStudentIDAndSectionBatchID;
            //  var reqObj = {};
            // reqObj.StudentTypeID = 1;
            // reqObj.StudentList = [];
            // HTTP.post(url, reqObj, function (status, response) {
            //     if (response.data == true) {
            //         //Dialog.ok("Your Request is send Successfully");
            //         $state.reload();
            //     }
            //     else {
            //         Dialog.ok("Something went Wrong");
            //     }
            // })

        }


        // vm.uploadFile = uploadFile;
        // function uploadFile(file) {
        //     vm.loader = true;
        //     var formdata = new FormData();

        //     if (file.files && file.files[0]) {

        //         var reader = new FileReader();

        //         reader.onload = function (e) {
        //             vm.src = e.target.result;
        //             $rootScope.$apply();

        //         }

        //         reader.readAsDataURL(file.files[0]);
        //     }

        //     for (var i = 0; i < file.files.length; i++) {
        //         formdata.append("uploadedFile", file.files[i])
        //     }



        //     var tokkenKey = KeyService.getConstantsKey().TOKKEN_KEY;
        //     var Token = StorageService.getItem(localStorageService, tokkenKey).access_token;

        //     $http({
        //         method: "POST",
        //         url: api.baseUrl + api.UploadPostFile,
        //         transformRequest: [],
        //         headers: {
        //             'Content-Type': undefined
                    
        //             // 'Authorization': 'bearer ' + Token
        //         },
        //         data: formdata
        //     }).then(function mySucces(response) {
        //         vm.loader = false;
        //         if (response.data.FileNames.length > 0) {
        //             HTTP.get(api.baseUrl + api.SyncDataFromFile + "?fileName=" + response.data.FileNames[0], function (status, response) {
        //                 if (status) {
        //                     if (response.data == true) {
        //                         Dialog.ok("File Synced Successfully");
        //                         $state.reload();
        //                     }
        //                     else {
        //                         Dialog.ok("Something wnet Wrong");
        //                         $state.reload();
        //                     }
        //                 }
        //             });
        //         }
        //         else {
        //             Dialog.ok("plpl Something wnet Wrong");
        //             $state.reload();
        //         }
        //         // AddNewEmployeeByCampusID(response.data.FileNames, _userID);
        //     }, function (error) {

        //         Dialog.ok("Something wnet Wrong");
        //         $state.reload();
        //     })

        // }






        // vm.GetAllStudentsAndFeeInstallments = GetAllStudentsAndFeeInstallments;
        // function GetAllStudentsAndFeeInstallments() {

            
        //     // HTTP.get(api.baseUrl + api.GetAllStudentsAndFeeInstallments + "?CampusID=" +  vm.CampusInfo.CampusID , function (status, response) {
        //     HTTP.getWithoutToken(api.baseUrl + api.GetAllStudentsAndFeeInstallments + "?CampusID=" +  vm.CampusInfo.CampusID , function (status, response) {
        //         if (status) {
        //             vm.StudentsAndFeeInstallmentsList = response.data;
        //             console.log("vm.StudentsAndFeeInstallmentsList", vm.StudentsAndFeeInstallmentsList);
        //             if (response.data.length > 0) {

        //                 var data = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(vm.StudentsAndFeeInstallmentsList));
        //                 var downloader = document.createElement('a');

        //                 downloader.setAttribute('href', data);
        //                 downloader.setAttribute('download', vm.CampusInfo.CampusTitle + '_' + vm.CampusInfo.CampusID + '_'+ Constants.dateformate(vm.TodayDate) + '.json');
        //                 downloader.click();
        //             }
        //             else {
        //                 Dialog.ok("No New Data Found to Sync");
        //             }
        //         }
        //     });
        // }



    }
})();