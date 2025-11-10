export interface RegisterDoctorRequest {
    firstName : string;
    middleName? : string;
    lastName : string;
    emailAddress : string;
    phoneNumber : string;
    gender : number;
    city : string;
    dateOfBirth : Date;
    password : string;
    yearsOfExperience : number;
    hospitalName : string;
    hospitalAddress? : string;
    hospitalCOntactNumber : string;
    qualification : string;
    specializationId : number;
}

export interface RegisterPatientRequest {
    firstName : string;
    middleName? : string;
    lastName : string;
    emailAddress : string;
    phoneNumber : string;
    gender : number;
    city : string;
    dateOfBirth : Date;
    password : string;
    bloodGroup : number;
    emergencyContactNumber : string;
    hasAlcoholAddiction : boolean;
    hasTobaccoAddiction : boolean;
    hasOtherAddiction : boolean;
    heightInCms : number;
    weightInkg : number;
}