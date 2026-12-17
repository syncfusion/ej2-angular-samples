/**
 * Example BPMN 2.0 documents for the BPMN editor sample.
 *
 * - hotelBooking: the process the sample opens with. A transaction that books a hotel, charges a card, compensates the booking
 *   when payment fails, and handles a booking-system error.
 * - invoiceApproval: written the way Camunda Modeler writes BPMN (bpmn: prefix, camunda: engine attributes, bpmn.io colours),
 *   with a pool, three lanes and gateway conditions.
 * - orderFulfilment: written the way SAP Signavio writes BPMN (default namespace, sid- ids, signavio: metadata), with two pools,
 *   message flows and a data store.
 *
 * The vendor-style files are hand-written to match those tools' conventions; they were not exported from the tools.
 */

export interface BpmnExample {
    id: string;
    text: string;
    fileName: string;
    source: string;
    xml: string;
}

const hotelBooking: string = `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" xmlns:camunda="http://camunda.org/schema/1.0/bpmn" id="Definitions_HotelBooking" targetNamespace="http://example.com/bpmn/hotel-booking">
  <bpmn:error id="Error_SystemFailure" name="Booking system failure" errorCode="BOOKING_SYSTEM" />
  <bpmn:process id="Process_HotelBooking" name="Hotel booking" isExecutable="true">
    <bpmn:startEvent id="Start_BookingRequested" name="Booking requested">
      <bpmn:outgoing>Flow_ToTransaction</bpmn:outgoing>
    </bpmn:startEvent>
    <bpmn:transaction id="Tx_BookTrip" name="Book trip">
      <bpmn:incoming>Flow_ToTransaction</bpmn:incoming>
      <bpmn:outgoing>Flow_ToTripBooked</bpmn:outgoing>
      <bpmn:startEvent id="Start_Tx">
        <bpmn:outgoing>Flow_TxToBook</bpmn:outgoing>
      </bpmn:startEvent>
      <bpmn:serviceTask id="Task_BookHotel" name="Book hotel" camunda:type="external" camunda:topic="book-hotel">
        <bpmn:incoming>Flow_TxToBook</bpmn:incoming>
        <bpmn:outgoing>Flow_BookToCharge</bpmn:outgoing>
        <bpmn:multiInstanceLoopCharacteristics />
      </bpmn:serviceTask>
      <bpmn:serviceTask id="Task_ChargeCard" name="Charge credit card" camunda:type="external" camunda:topic="charge-card">
        <bpmn:documentation>Charges the card on file. Retries twice before raising Card declined.</bpmn:documentation>
        <bpmn:incoming>Flow_BookToCharge</bpmn:incoming>
        <bpmn:outgoing>Flow_ChargeToDone</bpmn:outgoing>
      </bpmn:serviceTask>
      <bpmn:endEvent id="End_TxDone">
        <bpmn:incoming>Flow_ChargeToDone</bpmn:incoming>
      </bpmn:endEvent>
      <bpmn:boundaryEvent id="Boundary_Compensate" attachedToRef="Task_BookHotel">
        <bpmn:compensateEventDefinition />
      </bpmn:boundaryEvent>
      <bpmn:serviceTask id="Task_CancelHotel" name="Cancel hotel reservation" isForCompensation="true" camunda:type="external" camunda:topic="cancel-hotel" />
      <bpmn:boundaryEvent id="Boundary_CardDeclined" name="Card declined" attachedToRef="Task_ChargeCard">
        <bpmn:outgoing>Flow_DeclinedToFailed</bpmn:outgoing>
        <bpmn:errorEventDefinition />
      </bpmn:boundaryEvent>
      <bpmn:endEvent id="End_PaymentFailed" name="Payment failed">
        <bpmn:incoming>Flow_DeclinedToFailed</bpmn:incoming>
        <bpmn:cancelEventDefinition />
      </bpmn:endEvent>
      <bpmn:sequenceFlow id="Flow_TxToBook" sourceRef="Start_Tx" targetRef="Task_BookHotel" />
      <bpmn:sequenceFlow id="Flow_BookToCharge" sourceRef="Task_BookHotel" targetRef="Task_ChargeCard" />
      <bpmn:sequenceFlow id="Flow_ChargeToDone" sourceRef="Task_ChargeCard" targetRef="End_TxDone" />
      <bpmn:sequenceFlow id="Flow_DeclinedToFailed" sourceRef="Boundary_CardDeclined" targetRef="End_PaymentFailed" />
      <bpmn:association id="Assoc_Compensate" associationDirection="One" sourceRef="Boundary_Compensate" targetRef="Task_CancelHotel" />
    </bpmn:transaction>
    <bpmn:boundaryEvent id="Boundary_SystemFailure" name="Booking system failure" attachedToRef="Tx_BookTrip">
      <bpmn:outgoing>Flow_FailureToHazard</bpmn:outgoing>
      <bpmn:errorEventDefinition errorRef="Error_SystemFailure" />
    </bpmn:boundaryEvent>
    <bpmn:boundaryEvent id="Boundary_Cancelled" attachedToRef="Tx_BookTrip">
      <bpmn:outgoing>Flow_CancelToCancelled</bpmn:outgoing>
      <bpmn:cancelEventDefinition />
    </bpmn:boundaryEvent>
    <bpmn:endEvent id="End_Hazard" name="Hazard">
      <bpmn:incoming>Flow_FailureToHazard</bpmn:incoming>
    </bpmn:endEvent>
    <bpmn:endEvent id="End_Cancelled" name="Cancelled">
      <bpmn:incoming>Flow_CancelToCancelled</bpmn:incoming>
    </bpmn:endEvent>
    <bpmn:endEvent id="End_TripBooked" name="Trip booked">
      <bpmn:incoming>Flow_ToTripBooked</bpmn:incoming>
    </bpmn:endEvent>
    <bpmn:sequenceFlow id="Flow_ToTransaction" sourceRef="Start_BookingRequested" targetRef="Tx_BookTrip" />
    <bpmn:sequenceFlow id="Flow_FailureToHazard" sourceRef="Boundary_SystemFailure" targetRef="End_Hazard" />
    <bpmn:sequenceFlow id="Flow_CancelToCancelled" sourceRef="Boundary_Cancelled" targetRef="End_Cancelled" />
    <bpmn:sequenceFlow id="Flow_ToTripBooked" sourceRef="Tx_BookTrip" targetRef="End_TripBooked" />
  </bpmn:process>
  <bpmndi:BPMNDiagram id="Diagram_HotelBooking">
    <bpmndi:BPMNPlane id="Plane_HotelBooking" bpmnElement="Process_HotelBooking">
      <bpmndi:BPMNShape id="Start_BookingRequested_di" bpmnElement="Start_BookingRequested">
        <dc:Bounds x="22" y="182" width="36" height="36" />
        <bpmndi:BPMNLabel><dc:Bounds x="6" y="225" width="68" height="27" /></bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Tx_BookTrip_di" bpmnElement="Tx_BookTrip" isExpanded="true">
        <dc:Bounds x="90" y="70" width="560" height="300" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Start_Tx_di" bpmnElement="Start_Tx">
        <dc:Bounds x="122" y="154" width="36" height="36" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Task_BookHotel_di" bpmnElement="Task_BookHotel">
        <dc:Bounds x="200" y="132" width="120" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Task_ChargeCard_di" bpmnElement="Task_ChargeCard">
        <dc:Bounds x="380" y="132" width="120" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="End_TxDone_di" bpmnElement="End_TxDone">
        <dc:Bounds x="562" y="154" width="36" height="36" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Boundary_Compensate_di" bpmnElement="Boundary_Compensate">
        <dc:Bounds x="242" y="194" width="36" height="36" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Task_CancelHotel_di" bpmnElement="Task_CancelHotel">
        <dc:Bounds x="200" y="262" width="120" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Boundary_CardDeclined_di" bpmnElement="Boundary_CardDeclined">
        <dc:Bounds x="422" y="194" width="36" height="36" />
        <bpmndi:BPMNLabel><dc:Bounds x="447" y="237" width="70" height="14" /></bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="End_PaymentFailed_di" bpmnElement="End_PaymentFailed">
        <dc:Bounds x="562" y="282" width="36" height="36" />
        <bpmndi:BPMNLabel><dc:Bounds x="541" y="325" width="78" height="14" /></bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Boundary_SystemFailure_di" bpmnElement="Boundary_SystemFailure">
        <dc:Bounds x="232" y="352" width="36" height="36" />
        <bpmndi:BPMNLabel><dc:Bounds x="150" y="396" width="76" height="27" /></bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Boundary_Cancelled_di" bpmnElement="Boundary_Cancelled">
        <dc:Bounds x="462" y="352" width="36" height="36" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="End_Hazard_di" bpmnElement="End_Hazard">
        <dc:Bounds x="322" y="422" width="36" height="36" />
        <bpmndi:BPMNLabel><dc:Bounds x="321" y="465" width="38" height="14" /></bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="End_Cancelled_di" bpmnElement="End_Cancelled">
        <dc:Bounds x="552" y="422" width="36" height="36" />
        <bpmndi:BPMNLabel><dc:Bounds x="544" y="465" width="52" height="14" /></bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="End_TripBooked_di" bpmnElement="End_TripBooked">
        <dc:Bounds x="702" y="182" width="36" height="36" />
        <bpmndi:BPMNLabel><dc:Bounds x="690" y="225" width="60" height="14" /></bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="Flow_ToTransaction_di" bpmnElement="Flow_ToTransaction">
        <di:waypoint x="58" y="200" />
        <di:waypoint x="90" y="200" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_TxToBook_di" bpmnElement="Flow_TxToBook">
        <di:waypoint x="158" y="172" />
        <di:waypoint x="200" y="172" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_BookToCharge_di" bpmnElement="Flow_BookToCharge">
        <di:waypoint x="320" y="172" />
        <di:waypoint x="380" y="172" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_ChargeToDone_di" bpmnElement="Flow_ChargeToDone">
        <di:waypoint x="500" y="172" />
        <di:waypoint x="562" y="172" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_DeclinedToFailed_di" bpmnElement="Flow_DeclinedToFailed">
        <di:waypoint x="440" y="230" />
        <di:waypoint x="440" y="300" />
        <di:waypoint x="562" y="300" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Assoc_Compensate_di" bpmnElement="Assoc_Compensate">
        <di:waypoint x="260" y="230" />
        <di:waypoint x="260" y="262" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_FailureToHazard_di" bpmnElement="Flow_FailureToHazard">
        <di:waypoint x="250" y="388" />
        <di:waypoint x="250" y="440" />
        <di:waypoint x="322" y="440" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_CancelToCancelled_di" bpmnElement="Flow_CancelToCancelled">
        <di:waypoint x="480" y="388" />
        <di:waypoint x="480" y="440" />
        <di:waypoint x="552" y="440" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_ToTripBooked_di" bpmnElement="Flow_ToTripBooked">
        <di:waypoint x="650" y="200" />
        <di:waypoint x="702" y="200" />
      </bpmndi:BPMNEdge>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>
`;

const invoiceApproval: string = `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:camunda="http://camunda.org/schema/1.0/bpmn" xmlns:bioc="http://bpmn.io/schema/bpmn/biocolor/1.0" xmlns:color="http://www.omg.org/spec/BPMN/non-normative/color/1.0" id="Definitions_Invoice" targetNamespace="http://bpmn.io/schema/bpmn">
  <bpmn:collaboration id="Collaboration_Invoice">
    <bpmn:participant id="Participant_InvoiceReceipt" name="Invoice receipt" processRef="invoice" />
  </bpmn:collaboration>
  <bpmn:message id="Message_Invoice" name="Invoice" />
  <bpmn:process id="invoice" name="Invoice receipt" isExecutable="true" camunda:historyTimeToLive="30">
    <bpmn:laneSet id="LaneSet_Invoice">
      <bpmn:lane id="Lane_TeamAssistant" name="Team assistant">
        <bpmn:flowNodeRef>Start_InvoiceReceived</bpmn:flowNodeRef>
        <bpmn:flowNodeRef>Task_AssignApprover</bpmn:flowNodeRef>
        <bpmn:flowNodeRef>Task_ReviewInvoice</bpmn:flowNodeRef>
        <bpmn:flowNodeRef>Gateway_ReviewSuccessful</bpmn:flowNodeRef>
        <bpmn:flowNodeRef>End_NotProcessed</bpmn:flowNodeRef>
      </bpmn:lane>
      <bpmn:lane id="Lane_Approver" name="Approver">
        <bpmn:flowNodeRef>Task_ApproveInvoice</bpmn:flowNodeRef>
        <bpmn:flowNodeRef>Gateway_Approved</bpmn:flowNodeRef>
      </bpmn:lane>
      <bpmn:lane id="Lane_Accountant" name="Accountant">
        <bpmn:flowNodeRef>Task_PrepareTransfer</bpmn:flowNodeRef>
        <bpmn:flowNodeRef>Task_ArchiveInvoice</bpmn:flowNodeRef>
        <bpmn:flowNodeRef>End_Processed</bpmn:flowNodeRef>
      </bpmn:lane>
    </bpmn:laneSet>
    <bpmn:startEvent id="Start_InvoiceReceived" name="Invoice received" camunda:formKey="embedded:app:forms/start-form.html">
      <bpmn:outgoing>Flow_ToAssign</bpmn:outgoing>
      <bpmn:messageEventDefinition id="MessageDef_Invoice" messageRef="Message_Invoice" />
    </bpmn:startEvent>
    <bpmn:userTask id="Task_AssignApprover" name="Assign approver" camunda:assignee="demo">
      <bpmn:incoming>Flow_ToAssign</bpmn:incoming>
      <bpmn:outgoing>Flow_AssignToApprove</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:userTask id="Task_ApproveInvoice" name="Approve invoice" camunda:assignee="\${approver}">
      <bpmn:incoming>Flow_AssignToApprove</bpmn:incoming>
      <bpmn:incoming>Flow_ReviewedYes</bpmn:incoming>
      <bpmn:outgoing>Flow_ApproveToGateway</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:exclusiveGateway id="Gateway_Approved" name="Invoice approved?">
      <bpmn:incoming>Flow_ApproveToGateway</bpmn:incoming>
      <bpmn:outgoing>Flow_ApprovedYes</bpmn:outgoing>
      <bpmn:outgoing>Flow_ApprovedNo</bpmn:outgoing>
    </bpmn:exclusiveGateway>
    <bpmn:userTask id="Task_ReviewInvoice" name="Review invoice" camunda:assignee="demo">
      <bpmn:incoming>Flow_ApprovedNo</bpmn:incoming>
      <bpmn:outgoing>Flow_ReviewToGateway</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:exclusiveGateway id="Gateway_ReviewSuccessful" name="Review successful?">
      <bpmn:incoming>Flow_ReviewToGateway</bpmn:incoming>
      <bpmn:outgoing>Flow_ReviewedYes</bpmn:outgoing>
      <bpmn:outgoing>Flow_ReviewedNo</bpmn:outgoing>
    </bpmn:exclusiveGateway>
    <bpmn:endEvent id="End_NotProcessed" name="Invoice not processed">
      <bpmn:incoming>Flow_ReviewedNo</bpmn:incoming>
    </bpmn:endEvent>
    <bpmn:userTask id="Task_PrepareTransfer" name="Prepare bank transfer" camunda:candidateGroups="accounting">
      <bpmn:incoming>Flow_ApprovedYes</bpmn:incoming>
      <bpmn:outgoing>Flow_PrepareToArchive</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:serviceTask id="Task_ArchiveInvoice" name="Archive invoice" camunda:class="org.example.invoice.ArchiveInvoiceService">
      <bpmn:incoming>Flow_PrepareToArchive</bpmn:incoming>
      <bpmn:outgoing>Flow_ArchiveToEnd</bpmn:outgoing>
    </bpmn:serviceTask>
    <bpmn:endEvent id="End_Processed" name="Invoice processed">
      <bpmn:incoming>Flow_ArchiveToEnd</bpmn:incoming>
    </bpmn:endEvent>
    <bpmn:sequenceFlow id="Flow_ToAssign" sourceRef="Start_InvoiceReceived" targetRef="Task_AssignApprover" />
    <bpmn:sequenceFlow id="Flow_AssignToApprove" sourceRef="Task_AssignApprover" targetRef="Task_ApproveInvoice" />
    <bpmn:sequenceFlow id="Flow_ApproveToGateway" sourceRef="Task_ApproveInvoice" targetRef="Gateway_Approved" />
    <bpmn:sequenceFlow id="Flow_ApprovedYes" name="Yes" sourceRef="Gateway_Approved" targetRef="Task_PrepareTransfer">
      <bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">\${approved}</bpmn:conditionExpression>
    </bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_ApprovedNo" name="No" sourceRef="Gateway_Approved" targetRef="Task_ReviewInvoice">
      <bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">\${!approved}</bpmn:conditionExpression>
    </bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_ReviewToGateway" sourceRef="Task_ReviewInvoice" targetRef="Gateway_ReviewSuccessful" />
    <bpmn:sequenceFlow id="Flow_ReviewedYes" name="Yes" sourceRef="Gateway_ReviewSuccessful" targetRef="Task_ApproveInvoice">
      <bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">\${clarified}</bpmn:conditionExpression>
    </bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_ReviewedNo" name="No" sourceRef="Gateway_ReviewSuccessful" targetRef="End_NotProcessed">
      <bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">\${!clarified}</bpmn:conditionExpression>
    </bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_PrepareToArchive" sourceRef="Task_PrepareTransfer" targetRef="Task_ArchiveInvoice" />
    <bpmn:sequenceFlow id="Flow_ArchiveToEnd" sourceRef="Task_ArchiveInvoice" targetRef="End_Processed" />
  </bpmn:process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_Invoice">
    <bpmndi:BPMNPlane id="BPMNPlane_Invoice" bpmnElement="Collaboration_Invoice">
      <bpmndi:BPMNShape id="Participant_InvoiceReceipt_di" bpmnElement="Participant_InvoiceReceipt" isHorizontal="true">
        <dc:Bounds x="120" y="60" width="1000" height="480" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Lane_TeamAssistant_di" bpmnElement="Lane_TeamAssistant" isHorizontal="true">
        <dc:Bounds x="150" y="60" width="970" height="180" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Lane_Approver_di" bpmnElement="Lane_Approver" isHorizontal="true">
        <dc:Bounds x="150" y="240" width="970" height="150" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Lane_Accountant_di" bpmnElement="Lane_Accountant" isHorizontal="true">
        <dc:Bounds x="150" y="390" width="970" height="150" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Start_InvoiceReceived_di" bpmnElement="Start_InvoiceReceived">
        <dc:Bounds x="192" y="132" width="36" height="36" />
        <bpmndi:BPMNLabel><dc:Bounds x="168" y="175" width="84" height="14" /></bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Task_AssignApprover_di" bpmnElement="Task_AssignApprover">
        <dc:Bounds x="270" y="110" width="120" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Task_ApproveInvoice_di" bpmnElement="Task_ApproveInvoice">
        <dc:Bounds x="420" y="275" width="120" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Gateway_Approved_di" bpmnElement="Gateway_Approved" isMarkerVisible="true">
        <dc:Bounds x="600" y="290" width="50" height="50" />
        <bpmndi:BPMNLabel><dc:Bounds x="660" y="322" width="92" height="14" /></bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Task_ReviewInvoice_di" bpmnElement="Task_ReviewInvoice">
        <dc:Bounds x="565" y="110" width="120" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Gateway_ReviewSuccessful_di" bpmnElement="Gateway_ReviewSuccessful" isMarkerVisible="true">
        <dc:Bounds x="760" y="125" width="50" height="50" />
        <bpmndi:BPMNLabel><dc:Bounds x="737" y="182" width="96" height="14" /></bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="End_NotProcessed_di" bpmnElement="End_NotProcessed">
        <dc:Bounds x="922" y="132" width="36" height="36" />
        <bpmndi:BPMNLabel><dc:Bounds x="886" y="175" width="108" height="14" /></bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Task_PrepareTransfer_di" bpmnElement="Task_PrepareTransfer">
        <dc:Bounds x="700" y="425" width="120" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Task_ArchiveInvoice_di" bpmnElement="Task_ArchiveInvoice" bioc:stroke="#1e88e5" bioc:fill="#bbdefb" color:background-color="#bbdefb" color:border-color="#1e88e5">
        <dc:Bounds x="870" y="425" width="120" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="End_Processed_di" bpmnElement="End_Processed">
        <dc:Bounds x="1042" y="447" width="36" height="36" />
        <bpmndi:BPMNLabel><dc:Bounds x="1016" y="490" width="88" height="14" /></bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="Flow_ToAssign_di" bpmnElement="Flow_ToAssign">
        <di:waypoint x="228" y="150" />
        <di:waypoint x="270" y="150" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_AssignToApprove_di" bpmnElement="Flow_AssignToApprove">
        <di:waypoint x="390" y="150" />
        <di:waypoint x="405" y="150" />
        <di:waypoint x="405" y="315" />
        <di:waypoint x="420" y="315" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_ApproveToGateway_di" bpmnElement="Flow_ApproveToGateway">
        <di:waypoint x="540" y="315" />
        <di:waypoint x="600" y="315" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_ApprovedYes_di" bpmnElement="Flow_ApprovedYes">
        <di:waypoint x="625" y="340" />
        <di:waypoint x="625" y="465" />
        <di:waypoint x="700" y="465" />
        <bpmndi:BPMNLabel><dc:Bounds x="633" y="400" width="20" height="14" /></bpmndi:BPMNLabel>
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_ApprovedNo_di" bpmnElement="Flow_ApprovedNo">
        <di:waypoint x="625" y="290" />
        <di:waypoint x="625" y="190" />
        <bpmndi:BPMNLabel><dc:Bounds x="633" y="235" width="16" height="14" /></bpmndi:BPMNLabel>
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_ReviewToGateway_di" bpmnElement="Flow_ReviewToGateway">
        <di:waypoint x="685" y="150" />
        <di:waypoint x="760" y="150" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_ReviewedYes_di" bpmnElement="Flow_ReviewedYes">
        <di:waypoint x="785" y="125" />
        <di:waypoint x="785" y="85" />
        <di:waypoint x="480" y="85" />
        <di:waypoint x="480" y="275" />
        <bpmndi:BPMNLabel><dc:Bounds x="793" y="96" width="20" height="14" /></bpmndi:BPMNLabel>
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_ReviewedNo_di" bpmnElement="Flow_ReviewedNo">
        <di:waypoint x="810" y="150" />
        <di:waypoint x="922" y="150" />
        <bpmndi:BPMNLabel><dc:Bounds x="858" y="130" width="16" height="14" /></bpmndi:BPMNLabel>
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_PrepareToArchive_di" bpmnElement="Flow_PrepareToArchive">
        <di:waypoint x="820" y="465" />
        <di:waypoint x="870" y="465" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_ArchiveToEnd_di" bpmnElement="Flow_ArchiveToEnd">
        <di:waypoint x="990" y="465" />
        <di:waypoint x="1042" y="465" />
      </bpmndi:BPMNEdge>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>
`;

const orderFulfilment: string = `<?xml version="1.0" encoding="UTF-8"?>
<definitions xmlns="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:omgdc="http://www.omg.org/spec/DD/20100524/DC" xmlns:omgdi="http://www.omg.org/spec/DD/20100524/DI" xmlns:signavio="http://www.signavio.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" id="sid-defs-order" targetNamespace="http://www.signavio.com" expressionLanguage="http://www.w3.org/TR/XPath" typeLanguage="http://www.w3.org/2001/XMLSchema">
   <collaboration id="sid-collab-order">
      <participant id="sid-pool-customer" name="Customer" />
      <participant id="sid-pool-shop" name="Online shop" processRef="sid-process-shop" />
      <messageFlow id="sid-mf-order" name="Order" sourceRef="sid-pool-customer" targetRef="sid-start-order" />
      <messageFlow id="sid-mf-cancel" name="Cancellation notice" sourceRef="sid-task-notify" targetRef="sid-pool-customer" />
      <messageFlow id="sid-mf-shipped" name="Shipping confirmation" sourceRef="sid-end-shipped" targetRef="sid-pool-customer" />
   </collaboration>
   <message id="sid-msg-order" name="Order" />
   <message id="sid-msg-shipped" name="Shipping confirmation" />
   <process id="sid-process-shop" name="Online shop" processType="None" isClosed="false" isExecutable="false">
      <laneSet id="sid-laneset-shop">
         <lane id="sid-lane-sales" name="Sales">
            <flowNodeRef>sid-start-order</flowNodeRef>
            <flowNodeRef>sid-task-check</flowNodeRef>
            <flowNodeRef>sid-gw-stock</flowNodeRef>
            <flowNodeRef>sid-task-notify</flowNodeRef>
            <flowNodeRef>sid-end-cancelled</flowNodeRef>
         </lane>
         <lane id="sid-lane-warehouse" name="Warehouse">
            <flowNodeRef>sid-gw-split</flowNodeRef>
            <flowNodeRef>sid-task-pack</flowNodeRef>
            <flowNodeRef>sid-task-label</flowNodeRef>
            <flowNodeRef>sid-gw-join</flowNodeRef>
            <flowNodeRef>sid-task-ship</flowNodeRef>
            <flowNodeRef>sid-end-shipped</flowNodeRef>
         </lane>
      </laneSet>
      <startEvent id="sid-start-order" name="Order received">
         <extensionElements><signavio:signavioMetaData metaKey="bgcolor" metaValue="#ffffff" /></extensionElements>
         <outgoing>sid-flow-1</outgoing>
         <messageEventDefinition id="sid-med-order" messageRef="sid-msg-order" />
      </startEvent>
      <task id="sid-task-check" name="Check stock">
         <extensionElements>
            <signavio:signavioMetaData metaKey="bgcolor" metaValue="#ffffcc" />
            <signavio:signavioMetaData metaKey="risklevel" metaValue="low" />
         </extensionElements>
         <incoming>sid-flow-1</incoming>
         <outgoing>sid-flow-2</outgoing>
         <property id="sid-prop-check" name="__targetRef_placeholder" />
         <dataInputAssociation id="sid-dia-inventory">
            <sourceRef>sid-store-inventory</sourceRef>
            <targetRef>sid-prop-check</targetRef>
         </dataInputAssociation>
      </task>
      <exclusiveGateway id="sid-gw-stock" name="In stock?" gatewayDirection="Diverging" default="sid-flow-yes">
         <incoming>sid-flow-2</incoming>
         <outgoing>sid-flow-yes</outgoing>
         <outgoing>sid-flow-no</outgoing>
      </exclusiveGateway>
      <sendTask id="sid-task-notify" name="Notify customer" messageRef="sid-msg-order">
         <extensionElements><signavio:signavioMetaData metaKey="bgcolor" metaValue="#ffffcc" /></extensionElements>
         <incoming>sid-flow-no</incoming>
         <outgoing>sid-flow-3</outgoing>
      </sendTask>
      <endEvent id="sid-end-cancelled" name="Order cancelled">
         <incoming>sid-flow-3</incoming>
      </endEvent>
      <parallelGateway id="sid-gw-split" gatewayDirection="Diverging">
         <incoming>sid-flow-yes</incoming>
         <outgoing>sid-flow-4</outgoing>
         <outgoing>sid-flow-5</outgoing>
      </parallelGateway>
      <task id="sid-task-pack" name="Pack items">
         <extensionElements><signavio:signavioMetaData metaKey="bgcolor" metaValue="#ffffcc" /></extensionElements>
         <incoming>sid-flow-4</incoming>
         <outgoing>sid-flow-6</outgoing>
      </task>
      <task id="sid-task-label" name="Print shipping label">
         <extensionElements><signavio:signavioMetaData metaKey="bgcolor" metaValue="#ffffcc" /></extensionElements>
         <incoming>sid-flow-5</incoming>
         <outgoing>sid-flow-7</outgoing>
      </task>
      <parallelGateway id="sid-gw-join" gatewayDirection="Converging">
         <incoming>sid-flow-6</incoming>
         <incoming>sid-flow-7</incoming>
         <outgoing>sid-flow-8</outgoing>
      </parallelGateway>
      <sendTask id="sid-task-ship" name="Ship order">
         <extensionElements><signavio:signavioMetaData metaKey="bgcolor" metaValue="#ffffcc" /></extensionElements>
         <incoming>sid-flow-8</incoming>
         <outgoing>sid-flow-9</outgoing>
      </sendTask>
      <endEvent id="sid-end-shipped" name="Order shipped">
         <incoming>sid-flow-9</incoming>
         <messageEventDefinition id="sid-med-shipped" messageRef="sid-msg-shipped" />
      </endEvent>
      <dataStoreReference id="sid-store-inventory" name="Inventory" />
      <sequenceFlow id="sid-flow-1" sourceRef="sid-start-order" targetRef="sid-task-check" />
      <sequenceFlow id="sid-flow-2" sourceRef="sid-task-check" targetRef="sid-gw-stock" />
      <sequenceFlow id="sid-flow-yes" name="Yes" sourceRef="sid-gw-stock" targetRef="sid-gw-split" />
      <sequenceFlow id="sid-flow-no" name="No" sourceRef="sid-gw-stock" targetRef="sid-task-notify">
         <conditionExpression xsi:type="tFormalExpression">stock &lt; quantity</conditionExpression>
      </sequenceFlow>
      <sequenceFlow id="sid-flow-3" sourceRef="sid-task-notify" targetRef="sid-end-cancelled" />
      <sequenceFlow id="sid-flow-4" sourceRef="sid-gw-split" targetRef="sid-task-pack" />
      <sequenceFlow id="sid-flow-5" sourceRef="sid-gw-split" targetRef="sid-task-label" />
      <sequenceFlow id="sid-flow-6" sourceRef="sid-task-pack" targetRef="sid-gw-join" />
      <sequenceFlow id="sid-flow-7" sourceRef="sid-task-label" targetRef="sid-gw-join" />
      <sequenceFlow id="sid-flow-8" sourceRef="sid-gw-join" targetRef="sid-task-ship" />
      <sequenceFlow id="sid-flow-9" sourceRef="sid-task-ship" targetRef="sid-end-shipped" />
   </process>
   <bpmndi:BPMNDiagram id="sid-diagram-order">
      <bpmndi:BPMNPlane id="sid-plane-order" bpmnElement="sid-collab-order">
         <bpmndi:BPMNShape id="sid-pool-customer_gui" bpmnElement="sid-pool-customer" isHorizontal="true">
            <omgdc:Bounds x="100" y="40" width="1100" height="80" />
         </bpmndi:BPMNShape>
         <bpmndi:BPMNShape id="sid-pool-shop_gui" bpmnElement="sid-pool-shop" isHorizontal="true">
            <omgdc:Bounds x="100" y="180" width="1100" height="400" />
         </bpmndi:BPMNShape>
         <bpmndi:BPMNShape id="sid-lane-sales_gui" bpmnElement="sid-lane-sales" isHorizontal="true">
            <omgdc:Bounds x="130" y="180" width="1070" height="200" />
         </bpmndi:BPMNShape>
         <bpmndi:BPMNShape id="sid-lane-warehouse_gui" bpmnElement="sid-lane-warehouse" isHorizontal="true">
            <omgdc:Bounds x="130" y="380" width="1070" height="200" />
         </bpmndi:BPMNShape>
         <bpmndi:BPMNShape id="sid-start-order_gui" bpmnElement="sid-start-order">
            <omgdc:Bounds x="175" y="265" width="30" height="30" />
            <bpmndi:BPMNLabel><omgdc:Bounds x="151" y="300" width="78" height="14" /></bpmndi:BPMNLabel>
         </bpmndi:BPMNShape>
         <bpmndi:BPMNShape id="sid-task-check_gui" bpmnElement="sid-task-check">
            <omgdc:Bounds x="250" y="240" width="100" height="80" />
         </bpmndi:BPMNShape>
         <bpmndi:BPMNShape id="sid-gw-stock_gui" bpmnElement="sid-gw-stock" isMarkerVisible="true">
            <omgdc:Bounds x="420" y="260" width="40" height="40" />
            <bpmndi:BPMNLabel><omgdc:Bounds x="410" y="236" width="60" height="14" /></bpmndi:BPMNLabel>
         </bpmndi:BPMNShape>
         <bpmndi:BPMNShape id="sid-task-notify_gui" bpmnElement="sid-task-notify">
            <omgdc:Bounds x="880" y="240" width="100" height="80" />
         </bpmndi:BPMNShape>
         <bpmndi:BPMNShape id="sid-end-cancelled_gui" bpmnElement="sid-end-cancelled">
            <omgdc:Bounds x="1036" y="266" width="28" height="28" />
            <bpmndi:BPMNLabel><omgdc:Bounds x="1008" y="300" width="84" height="14" /></bpmndi:BPMNLabel>
         </bpmndi:BPMNShape>
         <bpmndi:BPMNShape id="sid-gw-split_gui" bpmnElement="sid-gw-split">
            <omgdc:Bounds x="420" y="460" width="40" height="40" />
         </bpmndi:BPMNShape>
         <bpmndi:BPMNShape id="sid-task-pack_gui" bpmnElement="sid-task-pack">
            <omgdc:Bounds x="520" y="400" width="100" height="70" />
         </bpmndi:BPMNShape>
         <bpmndi:BPMNShape id="sid-task-label_gui" bpmnElement="sid-task-label">
            <omgdc:Bounds x="520" y="495" width="100" height="70" />
         </bpmndi:BPMNShape>
         <bpmndi:BPMNShape id="sid-gw-join_gui" bpmnElement="sid-gw-join">
            <omgdc:Bounds x="700" y="460" width="40" height="40" />
         </bpmndi:BPMNShape>
         <bpmndi:BPMNShape id="sid-task-ship_gui" bpmnElement="sid-task-ship">
            <omgdc:Bounds x="790" y="440" width="100" height="80" />
         </bpmndi:BPMNShape>
         <bpmndi:BPMNShape id="sid-end-shipped_gui" bpmnElement="sid-end-shipped">
            <omgdc:Bounds x="1126" y="466" width="28" height="28" />
            <bpmndi:BPMNLabel><omgdc:Bounds x="1100" y="500" width="80" height="14" /></bpmndi:BPMNLabel>
         </bpmndi:BPMNShape>
         <bpmndi:BPMNShape id="sid-store-inventory_gui" bpmnElement="sid-store-inventory">
            <omgdc:Bounds x="270" y="470" width="50" height="50" />
            <bpmndi:BPMNLabel><omgdc:Bounds x="270" y="525" width="50" height="14" /></bpmndi:BPMNLabel>
         </bpmndi:BPMNShape>
         <bpmndi:BPMNEdge id="sid-flow-1_gui" bpmnElement="sid-flow-1">
            <omgdi:waypoint x="205" y="280" />
            <omgdi:waypoint x="250" y="280" />
         </bpmndi:BPMNEdge>
         <bpmndi:BPMNEdge id="sid-flow-2_gui" bpmnElement="sid-flow-2">
            <omgdi:waypoint x="350" y="280" />
            <omgdi:waypoint x="420" y="280" />
         </bpmndi:BPMNEdge>
         <bpmndi:BPMNEdge id="sid-flow-yes_gui" bpmnElement="sid-flow-yes">
            <omgdi:waypoint x="440" y="300" />
            <omgdi:waypoint x="440" y="460" />
            <bpmndi:BPMNLabel><omgdc:Bounds x="447" y="370" width="20" height="14" /></bpmndi:BPMNLabel>
         </bpmndi:BPMNEdge>
         <bpmndi:BPMNEdge id="sid-flow-no_gui" bpmnElement="sid-flow-no">
            <omgdi:waypoint x="460" y="280" />
            <omgdi:waypoint x="880" y="280" />
            <bpmndi:BPMNLabel><omgdc:Bounds x="470" y="262" width="16" height="14" /></bpmndi:BPMNLabel>
         </bpmndi:BPMNEdge>
         <bpmndi:BPMNEdge id="sid-flow-3_gui" bpmnElement="sid-flow-3">
            <omgdi:waypoint x="980" y="280" />
            <omgdi:waypoint x="1036" y="280" />
         </bpmndi:BPMNEdge>
         <bpmndi:BPMNEdge id="sid-flow-4_gui" bpmnElement="sid-flow-4">
            <omgdi:waypoint x="440" y="460" />
            <omgdi:waypoint x="440" y="435" />
            <omgdi:waypoint x="520" y="435" />
         </bpmndi:BPMNEdge>
         <bpmndi:BPMNEdge id="sid-flow-5_gui" bpmnElement="sid-flow-5">
            <omgdi:waypoint x="440" y="500" />
            <omgdi:waypoint x="440" y="530" />
            <omgdi:waypoint x="520" y="530" />
         </bpmndi:BPMNEdge>
         <bpmndi:BPMNEdge id="sid-flow-6_gui" bpmnElement="sid-flow-6">
            <omgdi:waypoint x="620" y="435" />
            <omgdi:waypoint x="720" y="435" />
            <omgdi:waypoint x="720" y="460" />
         </bpmndi:BPMNEdge>
         <bpmndi:BPMNEdge id="sid-flow-7_gui" bpmnElement="sid-flow-7">
            <omgdi:waypoint x="620" y="530" />
            <omgdi:waypoint x="720" y="530" />
            <omgdi:waypoint x="720" y="500" />
         </bpmndi:BPMNEdge>
         <bpmndi:BPMNEdge id="sid-flow-8_gui" bpmnElement="sid-flow-8">
            <omgdi:waypoint x="740" y="480" />
            <omgdi:waypoint x="790" y="480" />
         </bpmndi:BPMNEdge>
         <bpmndi:BPMNEdge id="sid-flow-9_gui" bpmnElement="sid-flow-9">
            <omgdi:waypoint x="890" y="480" />
            <omgdi:waypoint x="1126" y="480" />
         </bpmndi:BPMNEdge>
         <bpmndi:BPMNEdge id="sid-dia-inventory_gui" bpmnElement="sid-dia-inventory">
            <omgdi:waypoint x="295" y="470" />
            <omgdi:waypoint x="295" y="320" />
         </bpmndi:BPMNEdge>
         <bpmndi:BPMNEdge id="sid-mf-order_gui" bpmnElement="sid-mf-order">
            <omgdi:waypoint x="190" y="120" />
            <omgdi:waypoint x="190" y="265" />
            <bpmndi:BPMNLabel><omgdc:Bounds x="196" y="150" width="32" height="14" /></bpmndi:BPMNLabel>
         </bpmndi:BPMNEdge>
         <bpmndi:BPMNEdge id="sid-mf-cancel_gui" bpmnElement="sid-mf-cancel">
            <omgdi:waypoint x="930" y="240" />
            <omgdi:waypoint x="930" y="120" />
            <bpmndi:BPMNLabel><omgdc:Bounds x="936" y="150" width="110" height="14" /></bpmndi:BPMNLabel>
         </bpmndi:BPMNEdge>
         <bpmndi:BPMNEdge id="sid-mf-shipped_gui" bpmnElement="sid-mf-shipped">
            <omgdi:waypoint x="1140" y="466" />
            <omgdi:waypoint x="1140" y="120" />
            <bpmndi:BPMNLabel><omgdc:Bounds x="1060" y="190" width="74" height="27" /></bpmndi:BPMNLabel>
         </bpmndi:BPMNEdge>
      </bpmndi:BPMNPlane>
   </bpmndi:BPMNDiagram>
</definitions>
`;

export const bpmnExamples: BpmnExample[] = [
    { id: 'hotel', text: 'Hotel booking', fileName: 'hotel-booking.bpmn', source: 'BPMN 2.0', xml: hotelBooking },
    { id: 'invoice', text: 'Invoice approval (Camunda style)', fileName: 'invoice-approval.bpmn', source: 'Camunda-style', xml: invoiceApproval },
    { id: 'order', text: 'Order fulfilment (Signavio style)', fileName: 'order-fulfilment.bpmn', source: 'Signavio-style', xml: orderFulfilment }
];
