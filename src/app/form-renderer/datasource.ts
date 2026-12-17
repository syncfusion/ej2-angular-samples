import { Schema } from "@syncfusion/ej2-angular-form-renderer";

export const customerService: Schema = {
  "version": "0.1.0",
  "properties": {
    "html": {
      "id": "staticHtml_1780380000000_101",
      "name": "staticHtml_101",
      "type": "string",
      "label": "HTML",
      "defaultValue": "<div class=\"form-title\"><h1>Customer Service</h1><p>Here to Help, Every Step of the Way</p></div>",
      "widget": "staticHtml"
    },
    "phoneNumber": {
      "id": "textbox_1780380000003_404",
      "name": "phone",
      "type": "string",
      "label": "Phone Number",
      "textboxType": "number",
      "widget": "inputMask",
      "labelPosition": "top",
      "size": "Bigger",
      "placeholder": "Enter your phone number"
    },
    "customerName": {
      "id": "textbox_1780380000001_202",
      "name": "customerName",
      "type": "string",
      "label": "Customer Name",
      "textboxType": "text",
      "required": true,
      "widget": "textbox",
      "labelPosition": "top",
      "size": "Bigger",
      "placeholder": "Enter your full name"
    },
    "emailAddress": {
      "id": "textbox_1780380000002_303",
      "name": "email",
      "type": "string",
      "label": "Email Address",
      "textboxType": "email",
      "widget": "textbox",
      "labelPosition": "top",
      "size": "Bigger",
      "placeholder": "Enter your email"
    },
    "category": {
      "id": "dropdown_1784806977213_757",
      "name": "category",
      "type": "string",
      "label": "Category",
      "required": true,
      "options": [
        "Bug",
        "Configuration",
        "Performance",
        "Access Issue",
        "Invoice",
        "Payment Failure",
        "Refund",
        "Subscription",
        "New Feature",
        "Enhancement",
        "Integration",
        "Product Information",
        "Pricing",
        "Documentation"
      ],
      "widget": "dropdown",
      "conditions": {
        "disabledWhen": {
          "condition": "and",
          "rules": [
            {
              "label": "Request Type",
              "field": "dropdown_1784806488933_725",
              "operator": "isempty",
              "type": "string",
              "value": null
            }
          ]
        },
        "choiceBasedField": {
          "primaryFieldId": "dropdown_1784806488933_725",
          "choiceMapping": {
            "Technical Support": [
              "Bug",
              "Configuration",
              "Performance",
              "Access Issue"
            ],
            "Billing": [
              "Invoice",
              "Payment Failure",
              "Refund",
              "Subscription"
            ],
            "General Inquiry": [
              "Product Information",
              "Pricing",
              "Documentation"
            ],
            "Feature Request": [
              "New Feature",
              "Enhancement",
              "Integration"
            ]
          },
          "showAllWhenNotMapped": false
        }
      },
      "size": "Bigger",
      "placeholder": "Enter the category",
      "labelPosition": "top"
    },
    "requestType": {
      "id": "dropdown_1784806488933_725",
      "name": "requestType",
      "type": "string",
      "label": "Request Type",
      "required": true,
      "options": [
        "Technical Support",
        "Billing",
        "General Inquiry",
        "Feature Request"
      ],
      "widget": "dropdown",
      "size": "Bigger",
      "placeholder": "Enter the request type",
      "labelPosition": "top"
    },
    "description": {
      "id": "textarea_1784807274610_757",
      "name": "description",
      "type": "string",
      "label": "Description",
      "required": true,
      "widget": "textarea",
      "size": "Bigger",
      "placeholder": "Enter the description"
    },
    "priority": {
      "id": "dropdown_1784807350904_540",
      "name": "priority",
      "type": "string",
      "label": "Priority",
      "required": true,
      "options": [
        "Low",
        "Medium",
        "High",
        "Critical"
      ],
      "widget": "dropdown",
      "size": "Bigger",
      "placeholder": "Enter the priority of the issue"
    },
    "submitRequest": {
      "id": "submit_button_initial",
      "name": "",
      "type": "button",
      "label": "Submit Request",
      "buttonType": "submit",
      "widget": "button",
      "size": "Bigger",
      "style": "primary",
      "position": "center"
    }
  },
  "layout": [
    {
      "type": "field",
      "propertyId": "html"
    },
    {
      "type": "panel",
      "id": "panel_1780381000000_001",
      "name": "panel_001",
      "label": "Your Information",
      "children": [
        {
          "type": "table",
          "id": "table_1784805969209_126",
          "name": "table_31",
          "label": "Table",
          "hideBorders": true,
          "rows": 1,
          "cols": 2,
          "cells": [
            [
              {
                "row": 0,
                "col": 0,
                "children": [
                  {
                    "type": "field",
                    "propertyId": "customerName"
                  }
                ]
              },
              {
                "row": 0,
                "col": 1,
                "children": [
                  {
                    "type": "field",
                    "propertyId": "phoneNumber"
                  }
                ]
              }
            ]
          ]
        },
        {
          "type": "field",
          "propertyId": "emailAddress"
        }
      ]
    },
    {
      "type": "panel",
      "id": "panel_1780381000002_002",
      "name": "panel_002",
      "label": "Request Details",
      "children": [
        {
          "type": "table",
          "id": "table_1780381000003_303",
          "name": "table_303",
          "label": "Table",
          "hideBorders": true,
          "rows": 1,
          "cols": 2,
          "cells": [
            [
              {
                "row": 0,
                "col": 0,
                "children": [
                  {
                    "type": "field",
                    "propertyId": "requestType"
                  }
                ]
              },
              {
                "row": 0,
                "col": 1,
                "children": [
                  {
                    "type": "field",
                    "propertyId": "category"
                  }
                ]
              }
            ]
          ]
        },
        {
          "type": "field",
          "propertyId": "description"
        },
        {
          "type": "field",
          "propertyId": "priority"
        }
      ]
    },
    {
      "type": "field",
      "propertyId": "submitRequest"
    }
  ],
  "settings": {
    "name": "Customer Feedback Form",
    "width": "700px",
    "size": "Bigger"
  }
};

export const userRegistration: Schema = {
  "version": "0.1.0",
  "properties": {
    "html": {
      "id": "staticHtml_1779366656553_385",
      "name": "staticHtml_553",
      "type": "string",
      "label": "HTML",
      "defaultValue": "<div class=\"form-title\"><h1>Registration Form</h1></div><hr>",
      "widget": "staticHtml",
      "size": "Bigger"
    },
    "lastName": {
      "id": "textbox_1778743492061_220",
      "name": "textbox_267",
      "type": "string",
      "label": "Last Name",
      "textboxType": "text",
      "required": true,
      "widget": "textbox",
      "labelPosition": "top",
      "autocomplete": true,
      "size": "Bigger"
    },
    "firstName": {
      "id": "textbox_1778743347128_521",
      "name": "textbox_624",
      "type": "string",
      "label": "First Name",
      "textboxType": "text",
      "required": true,
      "widget": "textbox",
      "labelPosition": "top",
      "autocomplete": true,
      "size": "Bigger"
    },
    "phoneNumber": {
      "id": "textbox_1778743694408_294",
      "name": "textbox_604",
      "type": "string",
      "label": "Phone Number",
      "textboxType": "number",
      "widget": "inputMask",
      "labelPosition": "top",
      "autocomplete": true,
      "size": "Bigger"
    },
    "userName": {
      "id": "textbox_1778743622010_848",
      "name": "textbox_684",
      "type": "string",
      "label": "User Name",
      "textboxType": "text",
      "required": true,
      "widget": "textbox",
      "labelPosition": "top",
      "autocomplete": true,
      "size": "Bigger"
    },
    "confirmPassword": {
      "id": "textbox_1778744420029_685",
      "name": "textbox_29",
      "type": "string",
      "label": "Confirm Password",
      "textboxType": "password",
      "required": true,
      "widget": "textbox",
      "labelPosition": "top",
      "size": "Bigger",
      "customValidation": [
        {
          "expression": "valid = (input === {textbox_715}) ? true : 'Confirm password should match password'"
        }
      ]
    },
    "password": {
      "id": "textbox_1778744397712_334",
      "name": "textbox_715",
      "type": "string",
      "label": "Password",
      "textboxType": "password",
      "required": true,
      "minLength": 8,
      "widget": "textbox",
      "labelPosition": "top",
      "size": "Bigger"
    },
    "iAgreeToTheTermsAndConditions": {
      "id": "checkbox_1779362732753_574",
      "name": "checkbox_867",
      "type": "boolean",
      "label": "I agree to the Terms and Conditions",
      "widget": "checkbox",
      "size": "Bigger"
    },
    "submit": {
      "id": "submit_button_initial",
      "name": "",
      "type": "button",
      "label": "Submit",
      "buttonType": "submit",
      "widget": "button",
      "size": "Bigger"
    }
  },
  "layout": [
    {
      "type": "field",
      "propertyId": "html"
    },
    {
      "type": "panel",
      "id": "panel_1779362566261_783",
      "name": "panel_384",
      "label": "Personal Information",
      "children": [
        {
          "type": "table",
          "id": "table_1779362611831_406",
          "name": "table_727",
          "label": "Table",
          "hideBorders": true,
          "rows": 1,
          "cols": 2,
          "cells": [
            [
              {
                "row": 0,
                "col": 0,
                "children": [
                  {
                    "type": "field",
                    "propertyId": "firstName"
                  }
                ]
              },
              {
                "row": 0,
                "col": 1,
                "children": [
                  {
                    "type": "field",
                    "propertyId": "lastName"
                  }
                ]
              }
            ]
          ]
        },
        {
          "type": "field",
          "propertyId": "phoneNumber"
        }
      ]
    },
    {
      "type": "panel",
      "id": "panel_1779362669605_403",
      "name": "panel_554",
      "label": "Account Details",
      "children": [
        {
          "type": "field",
          "propertyId": "userName"
        },
        {
          "type": "table",
          "id": "table_1779362720807_367",
          "name": "table_728",
          "label": "Table",
          "hideBorders": true,
          "rows": 1,
          "cols": 2,
          "cells": [
            [
              {
                "row": 0,
                "col": 0,
                "children": [
                  {
                    "type": "field",
                    "propertyId": "password"
                  }
                ]
              },
              {
                "row": 0,
                "col": 1,
                "children": [
                  {
                    "type": "field",
                    "propertyId": "confirmPassword"
                  }
                ]
              }
            ]
          ]
        },
        {
          "type": "field",
          "propertyId": "iAgreeToTheTermsAndConditions"
        }
      ]
    },
    {
      "type": "field",
      "propertyId": "submit"
    }
  ],
  "settings": {
    "name": "Registration Form",
    "width": "700px"
  }
};

export const doctorsAppointment: any = {
  "version": "0.1.0",
  "properties": {
    "html": {
      "id": "staticHtml_1784808502326_789",
      "name": "staticHtml_134",
      "type": "string",
      "label": "HTML",
      "defaultValue": "<div class=\"form-title\"><h1>Doctor Appointment Booking</h1><p>Book your appointment quickly and conveniently with our healthcare specialists.</p></div><hr>",
      "widget": "staticHtml",
      "size": "Bigger"
    },
    "emailAddress": {
      "id": "textbox_emailAddress",
      "name": "emailAddress",
      "type": "string",
      "label": "Email Address",
      "textboxType": "email",
      "required": true,
      "widget": "textbox",
      "size": "Bigger"
    },
    "gender": {
      "id": "dropdown_gender",
      "name": "gender",
      "type": "string",
      "label": "Gender",
      "required": true,
      "options": [
        "Male",
        "Female",
        "Other"
      ],
      "widget": "dropdown",
      "size": "Bigger",
      "labelPosition": "top"
    },
    "age": {
      "id": "number_age",
      "name": "age",
      "type": "number",
      "label": "Age",
      "expressionValue": "AGE({dob})",
      "widget": "number",
      "readOnly": true,
      "size": "Bigger",
      "labelPosition": "top"
    },
    "patientName": {
      "id": "textbox_patientName",
      "name": "patientName",
      "type": "string",
      "label": "Patient Name",
      "textboxType": "text",
      "required": true,
      "widget": "textbox",
      "size": "Bigger",
      "labelPosition": "top"
    },
    "mobileNumber": {
      "id": "textbox_mobileNumber",
      "name": "mobileNumber",
      "type": "string",
      "label": "Mobile Number",
      "textboxType": "number",
      "required": true,
      "widget": "inputMask",
      "size": "Bigger",
      "labelPosition": "top"
    },
    "dateOfBirth": {
      "id": "date_dob",
      "name": "dob",
      "type": "string",
      "format": "date",
      "label": "Date of Birth",
      "required": true,
      "widget": "date",
      "size": "Bigger",
      "labelPosition": "top"
    },
    "doctor": {
      "id": "dropdown_doctor",
      "name": "doctor",
      "type": "string",
      "label": "Doctor",
      "required": true,
      "options": [
        "Dr. John Carter",
        "Dr. Emily Smith",
        "Dr. Sarah Wilson",
        "Dr. Michael Brown",
        "Dr. David Lee",
        "Dr. Lisa Thomas",
        "Dr. Robert Taylor",
        "Dr. James Walker"
      ],
      "widget": "dropdown",
      "conditions": {
        "disabledWhen": {
          "condition": "and",
          "rules": [
            {
              "label": "Department",
              "field": "dropdown_department",
              "operator": "isempty",
              "type": "string",
              "value": null
            }
          ]
        },
        "choiceBasedField": {
          "primaryFieldId": "dropdown_department",
          "choiceMapping": {
            "Cardiology": [
              "Dr. John Carter",
              "Dr. Emily Smith"
            ],
            "Dermatology": [
              "Dr. Sarah Wilson",
              "Dr. Michael Brown"
            ],
            "Pediatrics": [
              "Dr. David Lee",
              "Dr. Lisa Thomas"
            ],
            "Orthopedics": [
              "Dr. Robert Taylor",
              "Dr. James Walker"
            ]
          },
          "showAllWhenNotMapped": false
        }
      },
      "size": "Bigger",
      "labelPosition": "top"
    },
    "appointmentTime": {
      "id": "dropdown_appointmentTime",
      "name": "appointmentTime",
      "type": "string",
      "label": "Appointment Time",
      "required": true,
      "options": [
        "09:00 AM",
        "10:00 AM",
        "11:00 AM",
        "02:00 PM",
        "03:00 PM",
        "04:00 PM"
      ],
      "widget": "dropdown",
      "size": "Bigger",
      "labelPosition": "top"
    },
    "department": {
      "id": "dropdown_department",
      "name": "department",
      "type": "string",
      "label": "Department",
      "required": true,
      "options": [
        "Cardiology",
        "Dermatology",
        "Pediatrics",
        "Orthopedics"
      ],
      "widget": "dropdown",
      "size": "Bigger",
      "labelPosition": "top"
    },
    "appointmentDate": {
      "id": "date_appointmentDate",
      "name": "appointmentDate",
      "type": "string",
      "format": "date",
      "label": "Appointment Date",
      "required": true,
      "widget": "date",
      "size": "Bigger",
      "labelPosition": "top"
    },
    "visitType": {
      "id": "radio_visitType",
      "name": "visitType",
      "type": "string",
      "label": "Visit Type",
      "required": true,
      "options": [
        "Consultation",
        "Follow-up",
        "Routine Checkup",
        "Emergency"
      ],
      "widget": "radio",
      "size": "Bigger",
      "labelPosition": "top"
    },
    "reasonForVisit": {
      "id": "textarea_reasonForVisit",
      "name": "reasonForVisit",
      "type": "string",
      "label": "Reason for Visit",
      "required": true,
      "widget": "textarea",
      "size": "Bigger"
    },
    "hasInsurance": {
      "id": "radio_hasInsurance",
      "name": "hasInsurance",
      "type": "string",
      "label": "Has Insurance",
      "options": [
        "Yes",
        "No"
      ],
      "widget": "radio",
      "size": "Bigger"
    },
    "insuranceProvider": {
      "id": "textbox_insuranceProvider",
      "name": "insuranceProvider",
      "type": "string",
      "label": "Insurance Provider",
      "required": true,
      "widget": "textbox",
      "size": "Bigger",
      "labelPosition": "top"
    },
    "policyNumber": {
      "id": "textbox_policyNumber",
      "name": "policyNumber",
      "type": "string",
      "label": "Policy Number",
      "required": true,
      "widget": "textbox",
      "size": "Bigger",
      "labelPosition": "top"
    },
    "bookAppointment": {
      "id": "submit_button",
      "name": "submit",
      "type": "button",
      "label": "Book Appointment",
      "buttonType": "submit",
      "widget": "button",
      "style": "primary",
      "size": "Bigger"
    }
  },
  "layout": [
    {
      "type": "field",
      "propertyId": "html"
    },
    {
      "type": "panel",
      "id": "panel_patient",
      "name": "patientInformation",
      "label": "Patient Information",
      "children": [
        {
          "type": "table",
          "id": "table_patient",
          "label": "Table",
          "hideBorders": true,
          "rows": 1,
          "cols": 2,
          "cells": [
            [
              {
                "row": 0,
                "col": 0,
                "children": [
                  {
                    "type": "field",
                    "propertyId": "patientName"
                  },
                  {
                    "type": "field",
                    "propertyId": "mobileNumber"
                  },
                  {
                    "type": "field",
                    "propertyId": "dateOfBirth"
                  }
                ]
              },
              {
                "row": 0,
                "col": 1,
                "children": [
                  {
                    "type": "field",
                    "propertyId": "emailAddress"
                  },
                  {
                    "type": "field",
                    "propertyId": "gender"
                  },
                  {
                    "type": "field",
                    "propertyId": "age"
                  }
                ]
              }
            ]
          ]
        }
      ]
    },
    {
      "type": "panel",
      "id": "panel_appointment",
      "name": "appointmentDetails",
      "label": "Appointment Details",
      "children": [
        {
          "type": "table",
          "id": "table_appointment",
          "label": "Table",
          "hideBorders": true,
          "rows": 1,
          "cols": 2,
          "cells": [
            [
              {
                "row": 0,
                "col": 0,
                "children": [
                  {
                    "type": "field",
                    "propertyId": "department"
                  },
                  {
                    "type": "field",
                    "propertyId": "appointmentDate"
                  }
                ]
              },
              {
                "row": 0,
                "col": 1,
                "children": [
                  {
                    "type": "field",
                    "propertyId": "doctor"
                  },
                  {
                    "type": "field",
                    "propertyId": "appointmentTime"
                  }
                ]
              }
            ]
          ]
        },
        {
          "type": "field",
          "propertyId": "visitType"
        }
      ]
    },
    {
      "type": "panel",
      "id": "panel_medical",
      "name": "medicalInformation",
      "label": "Healthcare Information",
      "children": [
        {
          "type": "field",
          "propertyId": "reasonForVisit"
        },
        {
          "type": "field",
          "propertyId": "hasInsurance"
        },
        {
          "type": "table",
          "id": "table_1784808878405_280",
          "name": "table_657",
          "label": "Table",
          "hideBorders": true,
          "rows": 1,
          "cols": 1,
          "cells": [
            [
              {
                "row": 0,
                "col": 0,
                "children": [
                  {
                    "type": "field",
                    "propertyId": "insuranceProvider"
                  },
                  {
                    "type": "field",
                    "propertyId": "policyNumber"
                  }
                ]
              }
            ]
          ],
          "conditions": {
            "visibleWhen": {
              "condition": "and",
              "rules": [
                {
                  "label": "Has Insurance",
                  "field": "radio_hasInsurance",
                  "operator": "equal",
                  "type": "string",
                  "value": "Yes"
                }
              ]
            }
          }
        }
      ]
    },
    {
      "type": "field",
      "propertyId": "bookAppointment"
    }
  ],
  "settings": {
    "name": "Doctor Appointment Booking Form",
    "width": "900px",
    "size": "Bigger"
  }
};

export const contactForm: Schema = {
    "version": "1.0.0",
    "properties": {
        "formHeading": {
            "id": "formHeading",
            "name": "formHeading",
            "widget": "staticHtml",
            "hideLabel": true,
            "defaultValue": "<div style='text-align:center;padding:12px 0;'><h2>Contact Us</h2><p>We would love to hear from you. Please fill out the form below and our team will get back to you.</p></div>"
        },
        "fullName": {
            "id": "fullName",
            "name": "fullName",
            "type": "string",
            "widget": "textbox",
            "label": "Full Name",
            "placeholder": "Enter your full name",
            "required": true,
            "minLength": 2,
            "maxLength": 100,
            "labelPosition": "top",
            "templateId": 'textboxTemplate'
        },
        "email": {
            "id": "email",
            "name": "email",
            "type": "string",
            "widget": "textbox",
            "label": "Email Address",
            "placeholder": "Enter your email address",
            "textboxType": "email",
            "required": true,
            "labelPosition": "top",
            "templateId": 'emailTemplate',
        },
        "inquiryType": {
            "id": "inquiryType",
            "name": "inquiryType",
            "type": "string",
            "widget": "dropdown",
            "label": "Inquiry Type",
            "defaultValue": "",
            "placeholder": "Select inquiry type",
            "options": [
                {
                    "text": "General Inquiry",
                    "value": "general"
                },
                {
                    "text": "Sales",
                    "value": "sales"
                },
                {
                    "text": "Support",
                    "value": "support"
                },
                {
                    "text": "Partnership",
                    "value": "partnership"
                },
                {
                    "text": "Feedback",
                    "value": "feedback"
                }
            ],
            "labelPosition": "top"
        },
        "message": {
            "id": "message",
            "name": "message",
            "type": "string",
            "widget": "textarea",
            "label": "Message",
            "placeholder": "Enter your message",
            "required": true,
            "rows": 5,
            "minLength": 10,
            "maxLength": 1000,
            "labelPosition": "top"
        },
        "consent": {
            "id": "consent",
            "name": "consent",
            "type": "boolean",
            "widget": "checkbox",
            "label": "I agree to be contacted regarding my inquiry.",
            "required": true,
            "checked": false
        },
        "submit": {
            "id": "submit",
            "name": "submit",
            "type": "button",
            "label": "Submit",
            "buttonType": "submit",
            "widget": "button",
            "style": "primary"
        }
    },
    "layout": [
        {
            "type": "field",
            "propertyId": "formHeading"
        },
        {
            "type": "field",
            "propertyId": "fullName"
        },
        {
            "type": "field",
            "propertyId": "email"
        },
        {
            "type": "field",
            "propertyId": "inquiryType"
        },
        {
            "type": "field",
            "propertyId": "message"
        },
        {
            "type": "field",
            "propertyId": "consent"
        },
        {
            "type": "field",
            "propertyId": "submit"
        }
    ],
    "settings": {
        "name": "Contact Us"
    }
};

export const pagingSchema: Schema = {
  "version": "0.1.0",
  "properties": {
    "equipmentSetup": {
      "id": "equipmentSetup",
      "name": "equipmentSetup",
      "type": "matrix",
      "label": "Equipment Setup",
      "required": true,
      "widget": "matrix",
      "inputType": "radio",
      "tooltip": "Select the status that best describes each equipment item.",
      "matrixRows": [
        {
          "name": "laptop",
          "label": "Laptop"
        },
        {
          "name": "monitor",
          "label": "External monitor"
        },
        {
          "name": "headset",
          "label": "Headset"
        },
        {
          "name": "ergonomicEquipment",
          "label": "Ergonomic equipment"
        }
      ],
      "matrixOptions": [
        "Not needed",
        "Requested",
        "Received"
      ],
      "size": "Bigger"
    },
    "html": {
      "id": "staticHtml_1795522433826_859",
      "name": "staticHtml_466",
      "type": "string",
      "label": "HTML",
      "defaultValue": "<p><br><br></p>",
      "widget": "staticHtml",
      "size": "Bigger"
    },
    "accountAndBuildingAccess": {
      "id": "accountAccess",
      "name": "accountAccess",
      "type": "matrix",
      "label": "Account and Building Access",
      "required": true,
      "widget": "matrix",
      "inputType": "radio",
      "tooltip": "Select the setup status for each account or access item.",
      "matrixRows": [
        {
          "name": "email",
          "label": "Company email"
        },
        {
          "name": "hrPortal",
          "label": "HR portal"
        },
        {
          "name": "projectTools",
          "label": "Project tools"
        },
        {
          "name": "buildingBadge",
          "label": "Building access badge"
        }
      ],
      "matrixOptions": [
        "Not started",
        "In progress",
        "Ready"
      ],
      "size": "Bigger"
    },
    "html_522": {
      "id": "staticHtml_1795522490287_522",
      "name": "staticHtml_366",
      "type": "string",
      "label": "HTML",
      "defaultValue": "<p><br><br></p>",
      "widget": "staticHtml",
      "size": "Bigger"
    },
    "roleReadiness": {
      "id": "roleConfidence",
      "name": "roleConfidence",
      "type": "matrix",
      "label": "Role Readiness",
      "required": true,
      "widget": "matrix",
      "inputType": "radio",
      "tooltip": "Rate your current familiarity with each role-related area.",
      "matrixRows": [
        {
          "name": "roleResponsibilities",
          "label": "My role and responsibilities"
        },
        {
          "name": "companyPolicies",
          "label": "Company policies"
        },
        {
          "name": "securityPractices",
          "label": "Security practices"
        },
        {
          "name": "roleSoftware",
          "label": "Software used in my role"
        }
      ],
      "matrixOptions": [
        "Need an introduction",
        "Somewhat familiar",
        "Confident",
        "Can help others"
      ],
      "size": "Bigger"
    },
    "html_274": {
      "id": "staticHtml_1795522496929_274",
      "name": "staticHtml_234",
      "type": "string",
      "label": "HTML",
      "defaultValue": "<p><br><br></p>",
      "widget": "staticHtml",
      "size": "Bigger"
    },
    "trainingProgress": {
      "id": "trainingProgress",
      "name": "trainingProgress",
      "type": "matrix",
      "label": "Training Progress",
      "required": true,
      "widget": "matrix",
      "inputType": "radio",
      "tooltip": "Select the current completion status for each training item.",
      "matrixRows": [
        {
          "name": "orientation",
          "label": "Company orientation"
        },
        {
          "name": "dataPrivacy",
          "label": "Data privacy training"
        },
        {
          "name": "securityTraining",
          "label": "Security training"
        },
        {
          "name": "roleTraining",
          "label": "Role-specific training"
        }
      ],
      "matrixOptions": [
        "Not assigned",
        "Not started",
        "In progress",
        "Completed"
      ],
      "size": "Bigger"
    },
    "html_66": {
      "id": "staticHtml_1795522504307_66",
      "name": "staticHtml_571",
      "type": "string",
      "label": "HTML",
      "defaultValue": "<p><br><br></p>",
      "widget": "staticHtml",
      "size": "Bigger"
    },
    "preferredSupport": {
      "id": "supportPreferences",
      "name": "supportPreferences",
      "type": "matrix",
      "label": "Preferred Support",
      "required": true,
      "widget": "matrix",
      "inputType": "radio",
      "tooltip": "Choose how helpful each type of support would be to you.",
      "matrixRows": [
        {
          "name": "weeklyCheckIns",
          "label": "Weekly manager check-ins"
        },
        {
          "name": "teamBuddy",
          "label": "A teammate or onboarding buddy"
        },
        {
          "name": "writtenGuides",
          "label": "Written guides and procedures"
        },
        {
          "name": "earlyFeedback",
          "label": "Frequent feedback on early work"
        }
      ],
      "matrixOptions": [
        "Not useful",
        "Somewhat helpful",
        "Very helpful"
      ],
      "size": "Bigger"
    },
    "html_700": {
      "id": "staticHtml_1795522509769_700",
      "name": "staticHtml_149",
      "type": "string",
      "label": "HTML",
      "defaultValue": "<p><br><br></p>",
      "widget": "staticHtml",
      "size": "Bigger"
    },
    "firstmonthMilestones": {
      "id": "firstMonthMilestones",
      "name": "firstMonthMilestones",
      "type": "matrix",
      "label": "First-Month Milestones",
      "required": true,
      "widget": "matrix",
      "inputType": "radio",
      "tooltip": "Select the current progress status for each onboarding milestone.",
      "matrixRows": [
        {
          "name": "meetTeam",
          "label": "Meet key teammates"
        },
        {
          "name": "learnTools",
          "label": "Learn the main role-specific tools"
        },
        {
          "name": "completeFirstTask",
          "label": "Complete a first work assignment"
        },
        {
          "name": "reviewGoals",
          "label": "Review goals with my manager"
        }
      ],
      "matrixOptions": [
        "Not started",
        "In progress",
        "Completed"
      ],
      "size": "Bigger"
    },
    "html_121": {
      "id": "staticHtml_1795522515470_121",
      "name": "staticHtml_832",
      "type": "string",
      "label": "HTML",
      "defaultValue": "<p><br><br></p>",
      "widget": "staticHtml",
      "size": "Bigger"
    }
  },
  "layout": [
    {
      "type": "page",
      "id": "page_workspace",
      "name": "workspace",
      "label": "Page",
      "pageTitle": "Workspace Setup",
      "pageSubtitle": "Track your equipment requests and access setup.",
      "position": "SpaceBetween",
      "children": [
        {
          "type": "field",
          "propertyId": "equipmentSetup"
        },
        {
          "type": "field",
          "propertyId": "html"
        },
        {
          "type": "field",
          "propertyId": "accountAndBuildingAccess"
        },
        {
          "type": "field",
          "propertyId": "html_522"
        }
      ]
    },
    {
      "type": "page",
      "id": "page_training",
      "name": "training",
      "label": "Page",
      "pageTitle": "Training and Readiness",
      "pageSubtitle": "Share your confidence and track required training.",
      "position": "SpaceBetween",
      "children": [
        {
          "type": "field",
          "propertyId": "roleReadiness"
        },
        {
          "type": "field",
          "propertyId": "html_274"
        },
        {
          "type": "field",
          "propertyId": "trainingProgress"
        },
        {
          "type": "field",
          "propertyId": "html_66"
        }
      ]
    },
    {
      "type": "page",
      "id": "page_firstMonth",
      "name": "firstMonth",
      "label": "Page",
      "pageTitle": "First-Month Plan",
      "pageSubtitle": "Choose useful support and track your initial milestones.",
      "position": "SpaceBetween",
      "children": [
        {
          "type": "field",
          "propertyId": "preferredSupport"
        },
        {
          "type": "field",
          "propertyId": "html_700"
        },
        {
          "type": "field",
          "propertyId": "firstmonthMilestones"
        },
        {
          "type": "field",
          "propertyId": "html_121"
        }
      ]
    }
  ],
  "settings": {
    "name": "New Employee Onboarding",
    "validationMode": "description",
    "formType": "wizard",
    "showProgressbar": true,
    "showThankYouPage": true,
    "showRestartButton": true,
    "width": "100%",
    "size": "Bigger"
  }
};
