// angular.module('app.services', [])

// .factory('BlankFactory', [function() {

// }])

// .service('ConstantVariables', [function() {

//         var constants = {
//             USER_TYPE_TEACHER: 5, //Campus Admin User Type ID: 3
//             LOCAL_STORAGE_KEY: "ED_DOT_LOCAL_STORAGE_INFO"
//         };

//         return {
//             getConstants: function() {
//                 return constants;
//             }
//         }; 
//     }])
//     .service('StorageService', [function() {

//         return {
//             getItem: function(localStorageService, key) {
//                 return localStorageService.get(key);
//             },
//             setItem: function(localStorageService, key, data, storageType) {
//                 localStorageService.set(key, data, storageType);
//             }
//         };
//     }])

// .service('KeyService', [function() {
//     var constantsKeys = {
//         TOKKEN_KEY: 'TOKKEN_KEY',
//         USER_INFO_KEY: 'USER_INFO_KEY',
//         CAMPUS_ADMIN_INFO_KEY: 'CAMPUS_ADMIN_INFO_KEY',
//         CAMPUS_INFO_KEY: 'CAMPUS_INFO_KEY',
//         BATCH_INFO_KEY: 'BATCH_INFO_KEY',
//         CURRENT_BATCH: 'CURRENT_BATCH',
//         SELECTED_CLASS_KEY: 'SELECTED_CLASS_KEY',
//         SELECTED_BATCH_SECTION_KEY: 'SELECTED_BATCH_SECTION_KEY',
//         SELECTED_SECTION_KEY: 'SELECTED_SECTION_KEY',
//         SELECTED_COURSE: 'SELECTED_COURSE',
//         SELECTED_TEACHER_INFO_KEY: 'SELECTED_TEACHER_INFO_KEY',
//         FROM_STATE_ID_KEY: 'FROM_STATE_ID_KEY',
//         CAMPUS_ADMIN_CALENDAR_EVENTS: 'CAMPUS_ADMIN_CALENDAR_EVENTS',
//         FACULTY_CALENDAR_EVENTS: 'FACULTY_CALENDAR_EVENTS',
//         CLASS_OBJECT: 'CLASS_OBJECT',
//         STUDENT_CALENDAR_EVENTS: 'STUDENT_CALENDAR_EVENTS',
//         EMPLOYEE_KEY: 'EMPLOYEE_KEY',
//         SELECTED_STUDENT: 'SELECTED_STUDENT',
//         SELECED_QUERY:'SELECED_QUERY'


//     };
//     return {
//         getConstantsKey: function() {
//             return constantsKeys;
//         }
//     };

// }])


// .service('StrongPasswordValidate', [function() {

//         return {
//             validate: function(p) {

//                 var label1 = 0;
//                 var label2 = 0;
//                 var label3 = 0;
//                 var label4 = 0;
//                 var label5 = 0;
//                 if (p.length >= 8) { //min length
//                     label1 = 1;
//                 }
//                 // if (/[!@#$%^&*?_~]{1,}/.test(p)) { //min 2 special characters
//                 //     label2 = 1;
//                 // }
//                 // if (/[a-z]{2,}/.test(p)) { //min 2 a-z
//                 //     label3 = 1;
//                 // }
//                 // if (/[A-Z]{2,}/.test(p)) { //min 2 A-Z
//                 //     label4 = 1;
//                 // }
//                 // if (/[0-9]{2,}/.test(p)) { //min 2 0-9
//                 //     label5 = 1;
//                 // }

//                 var strong_password = label1 + label2 + label3 + label4 + label5;

//                 return strong_password;
//             }
//         };
//     }])
//     // function strongPassword() {

// // }
// .service('APIDataParser', [function() {

//     var param = function(obj) {
//         var query = '',
//             name, value, fullSubName, subName, subValue, innerObj, i;

//         for (name in obj) {
//             value = obj[name];

//             if (value instanceof Array) {
//                 for (i = 0; i < value.length; ++i) {
//                     subValue = value[i];
//                     fullSubName = name + '[' + i + ']';
//                     innerObj = {};
//                     innerObj[fullSubName] = subValue;
//                     query += param(innerObj) + '&';
//                 }
//             } else if (value instanceof Object) {
//                 for (subName in value) {
//                     subValue = value[subName];
//                     fullSubName = name + '[' + subName + ']';
//                     innerObj = {};
//                     innerObj[fullSubName] = subValue;
//                     query += param(innerObj) + '&';
//                 }
//             } else if (value !== undefined && value !== null)
//                 query += encodeURIComponent(name) + '=' + encodeURIComponent(value) + '&';
//         }

//         return query.length ? query.substr(0, query.length - 1) : query;
//     };

//     return {
//         getParserData: function(data) {
//             return angular.isObject(data) && String(data) !== '[object File]' ? param(data) : data;
//         }
//     };
// }])




// .service('imageValidateService', [function() {
//     return {
//         myFunc: function(fileName) {
//             var ext = fileName[0].name.match(/\.(.+)$/)[1];
//             if (angular.lowercase(ext) === 'jpg' || angular.lowercase(ext) === 'jpeg' || angular.lowercase(ext) === 'png') {
//                 return true;
//             } else {
//                 return "Invalid File formate.. ' " + ext + " '";
//             }
//         }


//     }
// }])



// .service('SharedSelectedFaculty', [function() {
//         var SelectedFaculty = null;

//         return {
//             getSelectedFaculty: function() {
//                 return SelectedFaculty;
//             },
//             setSelectedFaculty: function(value) {
//                 SelectedFaculty = value;
//             }
//         };
//     }])
//     /**
//      * Shared Selected Student Service Here 
//      */
//     .service('SharedSelectedStudent', [function() {
//         var SelectedStudent = null;
//         var constants = {
//             SHARED_SELECTED_STUDENT: 'SHARED_SELECTED_STUDENT'
//         }
//         return {
//             getSelectedStudent: function() {
//                 return SelectedStudent;
//             },
//             setSelectedStudent: function(value) {
//                 SelectedStudent = value;
//             },
//             getConstants: function() {
//                 return constants;
//             }

//         };
//     }])




// .service('SharedSelectedStudentContactDetails', [function() {
//     var SelectedStudent = null;
//     var constants = {
//         SHARED_SELECTED_STUDENT_CONTACT_DETAILS: 'SHARED_SELECTED_STUDENT_CONTACT_DETAILS'
//     };
//     return {
//         getSelectedStudentContactDetails: function() {
//             return SelectedStudent;
//         },
//         setSelectedStudentContactDetails: function(value) {
//             SelectedStudent = value;
//         },
//         getConstants: function() {
//             return constants;
//         }
//     };
// }])

// .service('SharedSelectedClass', [function() {
//         var SelectedClass = null;
//         var constants = {
//             SHARED_SELECTED_CLASS: 'SHARED_SELECTED_CLASS'
//         }
//         return {
//             getSelectedClass: function() {
//                 return SelectedClass;
//             },
//             setSelectedClass: function(value) {
//                 SelectedClass = value;
//             },
//             getConstants: function() {
//                 return constants;
//             }

//         };
//     }])
//     .service('SharedCampusAdminPostList', [function() {
//         var campusadminList = null;
//         return {
//             getlist: function() {
//                 return campusadminList;
//             },
//             setlst: function(value) {
//                 campusadminList = value;
//             }

//         };
//     }])

// .service('firebaseObj', [function() {

//     return {

//         get: function() {
//             console.log("test");
//             if (typeof firebaseObj == "undefined") {
//                 return null;
//             } else {
//                 return firebaseObj;
//             }
//         },
//         set: function(value) {
//             firebaseObj = value;
//         }

//     };
// }])

// .service('StartdateEndDate', [function() {
//     return {
//         validation: function(startdate, enddate) {
//             if (startdate >= enddate) {
//                 return false;
//             } else {
//                 return true;
//             }
//         }
//     }
// }]);



angular.module('app.services', [])

.factory('BlankFactory', [function() {

}])

.service('ConstantVariables', [function() {

        var constants = {
            USER_TYPE_TEACHER: 5, //Campus Admin User Type ID: 3
            LOCAL_STORAGE_KEY: "ED_DOT_LOCAL_STORAGE_INFO"
        };

        return {
            getConstants: function() {
                return constants;
            }
        }; 
    }])
    .service('StorageService', [function() {

        return {
            getItem: function(localStorageService, key) {
                return localStorageService.get(key);
            },
            setItem: function(localStorageService, key, data, storageType) {
                localStorageService.set(key, data, storageType);
            }
        };
    }])

.service('KeyService', [function() {
    var constantsKeys = {
        TOKKEN_KEY: 'TOKKEN_KEY',
        USER_INFO_KEY: 'USER_INFO_KEY',
        CAMPUS_ADMIN_INFO_KEY: 'CAMPUS_ADMIN_INFO_KEY',
        CAMPUS_INFO_KEY: 'CAMPUS_INFO_KEY',
        BATCH_INFO_KEY: 'BATCH_INFO_KEY',
        CURRENT_BATCH: 'CURRENT_BATCH',
        SELECTED_CLASS_KEY: 'SELECTED_CLASS_KEY',
        SELECTED_BATCH_SECTION_KEY: 'SELECTED_BATCH_SECTION_KEY',
        SELECTED_SECTION_KEY: 'SELECTED_SECTION_KEY',
        SELECTED_COURSE: 'SELECTED_COURSE',
        SELECTED_TEACHER_INFO_KEY: 'SELECTED_TEACHER_INFO_KEY',
        FROM_STATE_ID_KEY: 'FROM_STATE_ID_KEY',
        CAMPUS_ADMIN_CALENDAR_EVENTS: 'CAMPUS_ADMIN_CALENDAR_EVENTS',
        FACULTY_CALENDAR_EVENTS: 'FACULTY_CALENDAR_EVENTS',
        CLASS_OBJECT: 'CLASS_OBJECT',
        STUDENT_CALENDAR_EVENTS: 'STUDENT_CALENDAR_EVENTS',
        EMPLOYEE_KEY: 'EMPLOYEE_KEY',
        SELECTED_STUDENT: 'SELECTED_STUDENT',
        SELECED_QUERY:'SELECED_QUERY'


    };
    return {
        getConstantsKey: function() {
            return constantsKeys;
        }
    };

}])


.service('StrongPasswordValidate', [function() {

        return {
            validate: function(p) {

                var label1 = 0;
                var label2 = 0;
                var label3 = 0;
                var label4 = 0;
                var label5 = 0;
                if (p.length >= 8) { //min length
                    label1 = 1;
                }
                var strong_password = label1 + label2 + label3 + label4 + label5;
                return strong_password;
            }
        };
    }])
    // function strongPassword() {

// }
.service('APIDataParser', [function() {

    var param = function(obj) {
        var query = '',
            name, value, fullSubName, subName, subValue, innerObj, i;

        for (name in obj) {
            value = obj[name];

            if (value instanceof Array) {
                for (i = 0; i < value.length; ++i) {
                    subValue = value[i];
                    fullSubName = name + '[' + i + ']';
                    innerObj = {};
                    innerObj[fullSubName] = subValue;
                    query += param(innerObj) + '&';
                }
            } else if (value instanceof Object) {
                for (subName in value) {
                    subValue = value[subName];
                    fullSubName = name + '[' + subName + ']';
                    innerObj = {};
                    innerObj[fullSubName] = subValue;
                    query += param(innerObj) + '&';
                }
            } else if (value !== undefined && value !== null)
                query += encodeURIComponent(name) + '=' + encodeURIComponent(value) + '&';
        }

        return query.length ? query.substr(0, query.length - 1) : query;
    };

    return {
        getParserData: function(data) {
            return angular.isObject(data) && String(data) !== '[object File]' ? param(data) : data;
        }
    };
}])




.service('imageValidateService', [function() {
    return {
        myFunc: function(fileName) {
            var ext = fileName[0].name.match(/\.(.+)$/)[1];
            if (angular.lowercase(ext) === 'jpg' || angular.lowercase(ext) === 'jpeg' || angular.lowercase(ext) === 'png') {
                return true;
            } else {
                return "Invalid File formate.. ' " + ext + " '";
            }
        }


    }
}])



.service('SharedSelectedFaculty', [function() {
        var SelectedFaculty = null;

        return {
            getSelectedFaculty: function() {
                return SelectedFaculty;
            },
            setSelectedFaculty: function(value) {
                SelectedFaculty = value;
            }
        };
    }])
    /**
     * Shared Selected Student Service Here 
     */
    .service('SharedSelectedStudent', [function() {
        var SelectedStudent = null;
        var constants = {
            SHARED_SELECTED_STUDENT: 'SHARED_SELECTED_STUDENT'
        }
        return {
            getSelectedStudent: function() {
                return SelectedStudent;
            },
            setSelectedStudent: function(value) {
                SelectedStudent = value;
            },
            getConstants: function() {
                return constants;
            }

        };
    }])




.service('SharedSelectedStudentContactDetails', [function() {
    var SelectedStudent = null;
    var constants = {
        SHARED_SELECTED_STUDENT_CONTACT_DETAILS: 'SHARED_SELECTED_STUDENT_CONTACT_DETAILS'
    };
    return {
        getSelectedStudentContactDetails: function() {
            return SelectedStudent;
        },
        setSelectedStudentContactDetails: function(value) {
            SelectedStudent = value;
        },
        getConstants: function() {
            return constants;
        }
    };
}])

.service('SharedSelectedClass', [function() {
        var SelectedClass = null;
        var constants = {
            SHARED_SELECTED_CLASS: 'SHARED_SELECTED_CLASS'
        }
        return {
            getSelectedClass: function() {
                return SelectedClass;
            },
            setSelectedClass: function(value) {
                SelectedClass = value;
            },
            getConstants: function() {
                return constants;
            }

        };
    }])
    .service('SharedCampusAdminPostList', [function() {
        var campusadminList = null;
        return {
            getlist: function() {
                return campusadminList;
            },
            setlst: function(value) {
                campusadminList = value;
            }

        };
    }])

.service('firebaseObj', [function() {

    return {

        get: function() {
            console.log("test");
            if (typeof firebaseObj == "undefined") {
                return null;
            } else {
                return firebaseObj;
            }
        },
        set: function(value) {
            firebaseObj = value;
        }

    };
}])

.service('StartdateEndDate', [function() {
    return {
        validation: function(startdate, enddate) {
            if (startdate >= enddate) {
                return false;
            } else {
                return true;
            }
        }
    }
}])


// SERVICE AFTER DASHBOARD

.service('get', [function() {
    return {
        WeekStartEndDate: function(week) {
            
            if(week == "current")
            {
                var curr = new Date; 
                var first = curr.getDate() - curr.getDay() + 1; 
                var last = first + 6; 
                var firstday = new Date(curr.setDate(first));
                var lastday = new Date(curr.setDate(last));
    
                return {
                    WeekFirstDay:firstday,
                    WeekLastDay:lastday,
                }
            }else{
                var d=new Date();
                var day = d.getDay() + 1; 
                d.setTime(d.getTime()-(d.getDay()?d.getDay():7)*24*60*60*1000);
                var firstday = d;
                var dd = new Date();
                dd.setTime(d.getTime()-6*24*60*60*1000);
                var lastday = dd;
                return {
                    WeekLastDay:firstday,
                    WeekFirstDay:lastday,
                }
            }
           
        }
    }
}])

.service('CurrentMonthStartEndDate', [function() {
    return {
        get: function() {
            var date = new Date(), y = date.getFullYear(), m = date.getMonth();
            var firstDay = new Date(y, m, 1);
            var lastDay = new Date(y, m + 1, 0);
            return {
                startdate:firstDay,
                enddate:lastDay
            }
        }
    }
}])

.service('PreviousDate', [function() {
    return {
        get: function(days) {
            var priorDate = new Date();
            var CurrentDate = new Date();
            priorDate.setDate(priorDate.getDate() - days);
            return {
                startdate:priorDate,
                enddate:CurrentDate
            }
        }
    }
}])

.service('addDate', [function() {
    return {
        get: function(days) {
            var date = new Date();
           return priorDate.setDate(date.getDate() + days);
        }
    }
}])

.service('subDate', [function() {
    return {
        get: function(days) {
            var priorDate = new Date();
           return priorDate.setDate(priorDate.getDate() - days);
        }
    }
}]);
