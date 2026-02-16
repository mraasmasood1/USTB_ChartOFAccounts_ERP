(function() {
    'use strict';

    angular
        .module('app.core')
        .factory('firebaseService', firebaseService);

    /** @ngInject */
    function firebaseService($window, firebaseObj, Notification, api) {

        var FirebaseOn = false;
        try{
            return {

                /*
                 * 
                 * init firebase
                 * 
                 */
    
                init: function(FireBase, success) {
    
                    //-------------- Initialize Firebase -----------------//
    
                    if(FirebaseOn == false)
                    {
                        success(false, "Firebase IS OFF");
                        console.log("Firebase IS OFF");
                        return;
                    }
                    var app = firebaseObj.get();
    
                    if (app == null) {
    
                        var config = {
                            apiKey: "AIzaSyB-SvkMpf8TRDdu0IKwF2kUh7DCl2B_Rqc",
                            authDomain: "eddot-d33f2.firebaseapp.com",
                            databaseURL: "https://eddot-d33f2.firebaseio.com",
                            projectId: "eddot-d33f2",
                            storageBucket: "eddot-d33f2.appspot.com",
                            messagingSenderId: "808619185344"
                        };
    
                        app = FireBase.initializeApp(config);
                        firebaseObj.set(app);
    
                        //-------------- CONNECTION STATE -----------------//
    
                        var connectedRef = app.database().ref(".info/connected");
                        connectedRef.on("value", function(snap) {
    
                            if (snap.val() === true) {
    
                                console.log("connected");
                                firebaseObj.set(app);
                                success(true, app);
    
                            } else {
    
                                firebaseObj.set(null);
                                console.log("not connected");
                                success(false, "Not connected");
    
                            }
    
                        });
    
                        // var connectedRef = app.database().ref();
                        // // .child("CampusAdminPost/CampusSettings/Campus_" + campusAdmin.CampusInfoObj.CampusID);
                        // // var campusSetting = connectedRef
                        // var conn = null;
                        // connectedRef.child("CampusAdminPost/Campus_" + campusAdmin.CampusInfoObj.CampusID + "/CampusSettings")
                        //     .once("value", snapshot => {
                        //         var data = snapshot.val();
                        //         if (!data) {
                        //             var settingKey = connectedRef.child("CampusAdminPost/Campus_" + campusAdmin.CampusInfoObj.CampusID + "/CampusSettings").push(campusAdmin.PermissionsObj).key;
                        //             conn = connectedRef.child("CampusAdminPost/Campus_" + campusAdmin.CampusInfoObj.CampusID + "/CampusSettings/" + settingKey);
                        //             conn.on("child_changed", function(response) {
    
                        //                 console.log("Key ---", response.key);
                        //                 console.log("Value ---", response.val());
    
                        //             });
    
                        //         } else {
                        //             conn = connectedRef.child("CampusAdminPost/Campus_" + campusAdmin.CampusInfoObj.CampusID + "/CampusSettings/" + data.key);
                        //             conn.on("child_changed", function(response) {
    
                        //                 console.log("Key ---", response.key);
                        //                 console.log("Value ---", response.val());
    
                        //             });
                        //         }
                        //     });
    
    
    
    
    
    
    
    
    
    
    
                        // var firebaseDB = app.database().ref().child("CampusAdminPost/1/GeneralPost");
                        // firebaseDB.orderByChild('AddedDateTime').startAt(new Date().getTime()).on("child_added", function(snap) {
                        //     Notification.success({ message: snap.val().Statement });
                        // });
    
                    }
    
    
    
    
                },
    
                /*
                 * 
                 * INIT NOTIFICATIONS
                 * 
                 */
    
                initNotification: function(campusAdmin, firebassapps) {
    
                    var firebaseRef = firebassapps.database().ref();
                    var startTime = new Date().getTime();
    
                    var leaverequest = firebaseRef.child("CampusAdminPost/Campus_" + campusAdmin.CampusInfoObj.CampusID + "/LeaveRequest");
    
                    leaverequest.orderByChild('AddedDateTime').startAt(startTime).on("child_added", function(response) {
                        var Notifications = response.val();
                        Notify(Notifications);
                    })
    
                    function Notify(Notifications) {
                        Notification.info({
                            title: '<img class="avatar" src="' + api.baseUrl + api.UploadedUserImagesUrl + Notifications.DisplayPicture + '" />' + Notifications.Name,
                            message: Notifications.Statement
                        });
                    }
                },
                /*
                 * 
                 * ADD TEACHER TASK TO FIREBASE
                 * 
                 */
    
                addteacherTask: function(notificationObj, FireBase) {
                    var connectedRef = FireBase.database().ref();
                    connectedRef.child("TeacherTask").child(notificationObj.UserID).push().set(notificationObj);
                },
    
                /*
                 * 
                 * MARK TEACHER ATTENDANCE TO FIREBASE
                 * 
                 */
    
                markTeacherAttendance: function(notificationObj, FireBase) {
                    var connectedRef = FireBase.database().ref();
                    connectedRef.child("Teacher").child(notificationObj.ReceiverName + "_" + notificationObj.ReceiverUserID).push().set(notificationObj);
                },
    
    
                /*
                 * 
                 * ADD GENERAL POST NOTIFICATIONS
                 * 
                 */
    
                addGeneralPost: function(notificationObj, firebaseObj) {
                    var connectedRef = firebaseObj.database().ref();
                    connectedRef.child("CampusAdminPost").child("Campus_" + notificationObj.CampusID).child("GeneralPost").push().set(notificationObj);
                },
    
                /*
                 * 
                 * ADD FACULTY POST NOTIFICATIONS
                 * 
                 */
    
                addFacultyPost: function(notificationObj, firebaseObj) {
                    var connectedRef = firebaseObj.database().ref();
                    connectedRef.child("CampusAdminPost").child("Campus_" + notificationObj.CampusID).child("FacultyPost").push().set(notificationObj);
                },
    
                /*
                 * 
                 * ADD CAMPUS EVENT NOTIFICATIONS
                 * 
                 */
    
                addCampusEvent: function(notificationObj, firebaseObj) {
                    var connectedRef = firebaseObj.database().ref();
                    connectedRef.child("CampusAdminPost").child("Campus_" + notificationObj.CampusID).child("CampusEvent").push().set(notificationObj);
                },
    
                /*
                 * 
                 * CREATE DATESHEET NOTIFICATIONS
                 * 
                 */
    
                createDateSheet: function(notificationObj, firebaseObj) {
                    var connectedRef = firebaseObj.database().ref();
                    connectedRef.child("CampusAdminPost").child("DateSheet").child("CourseSectionBatch").child(notificationObj.CourseSectionBatchID).push().set(notificationObj);
                },
    
                /*
                 * 
                 * EDIT DATESHEET NOTIFICATIONS
                 * 
                 */
    
                editDateSheet: function(notificationObj, firebaseObj) {
                    var connectedRef = firebaseObj.database().ref();
                    connectedRef.child("CampusAdminPost").child("DateSheet").child("CourseSectionBatch").child(notificationObj.CourseSectionBatchID).push().set(notificationObj);
                },
    
                /*
                 * 
                 * CREATE RESIT DATESHEET NOTIFICATIONS
                 * 
                 */
    
                createResitDateSheet: function(notificationObj, firebaseObj) {
                    var connectedRef = firebaseObj.database().ref();
                    connectedRef.child("CampusAdminPost").child("DateSheetResit").child(notificationObj.ReceiverName + "_" + notificationObj.ReceiverUserID).push().set(notificationObj);
                },
    
                /*
                 * 
                 * EDIT RESIT DATESHEET NOTIFICATIONS
                 * 
                 */
    
                editResitDateSheet: function(notificationObj, firebaseObj) {
                    var connectedRef = firebaseObj.database().ref();
                    connectedRef.child("CampusAdminPost").child("DateSheetResit").child(notificationObj.ReceiverName + "_" + notificationObj.ReceiverUserID).push().set(notificationObj);
                },
    
                /*
                 * 
                 * EDIT EXAM RESULT NOTIFICATIONS
                 * 
                 */
    
                editExamResult: function(notificationObj, firebaseObj) {
                    var connectedRef = firebaseObj.database().ref();
                    //STUDENT NOTIFICATION
                    connectedRef.child("Student").child(notificationObj.ReceiverName + "_" + notificationObj.ReceiverUserID + "/ExamResults").push().set(notificationObj);
                    //GUARDIAN NOTIFICATION
                    connectedRef.child("Guardian/Childrens").child(notificationObj.ReceiverName + "_" + notificationObj.ReceiverUserID + "/ExamResults").push().set(notificationObj);
                },
    
                /*
                 * 
                 * ADD LEAVE APPROVAL NOTIFICATIONS
                 * 
                 */
    
                addLeaveApproval: function(notificationObj, firebaseObj) {
                    var connectedRef = firebaseObj.database().ref();
                    connectedRef.child("Teacher").child(notificationObj.Name + "_" + notificationObj.UserID).child("Leaves").push().set(notificationObj);
                },
    
            }
        }catch(e)
        {
            console.log("FIREBASE ERROR");
            console.log(e);
        }
        


    }
}());