// features/complaint.js : complaint wala feature/data
import {$} from '../core/dom.js';

function openComplaint(){$('complaintModal').hidden=false;$('complaintForm').hidden=false;$('complaintSuccess').hidden=true}
function closeComplaint(){$('complaintModal').hidden=true}
$('openComplaintBtn').addEventListener('click',openComplaint);$('closeComplaint').addEventListener('click',closeComplaint);$('cancelComplaint').addEventListener('click',closeComplaint);$('finishComplaint').addEventListener('click',closeComplaint);$('complaintModal').addEventListener('click',e=>{if(e.target===$('complaintModal'))closeComplaint()});
$('complaintForm').addEventListener('submit',e=>{e.preventDefault();const name=$('compName').value.trim(),type=$('compType').value,ticket='CMP-'+Date.now().toString().slice(-6);$('complaintSuccessMsg').textContent=`Thank you, ${name}. Your "${type}" report has been logged with demo ticket #${ticket}.`;$('complaintForm').hidden=true;$('complaintSuccess').hidden=false;$('complaintForm').reset()});

export {openComplaint,closeComplaint};
