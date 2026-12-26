const adminTranslations = {
  ar: {
    brand:"إدارة SSTPW", back_to_site:"العودة إلى الموقع", eyebrow:"منطقة خاصة", title:"إدارة SSTPW",
    intro:"إدارة الحرفاء والطلبات والفنيين والوسائط من مكان واحد.", setup_warning:"لا تضع مفتاح service_role في ملفات الموقع ولا ترسله لأحد.",
    email:"البريد الإلكتروني", send_magic_link:"إرسال رابط الدخول", signed_in_as:"تم تسجيل الدخول باسم", sign_out:"تسجيل الخروج",
    manager_eyebrow:"إدارة الطلبات", requests_title:"طلبات الحرفاء", refresh:"تحديث", new_request:"تسجيل طلب جديد",
    customer_name:"اسم الحريف", customer_phone:"الهاتف", customer_email:"البريد الإلكتروني", site_address:"عنوان موقع العمل",
    service_type:"نوع الخدمة", building_structure:"هيكل وبناء", plumbing:"سباكة", swimming_pool:"مسابح", public_works:"أشغال عامة", other:"أخرى",
    priority:"الأولوية", normal:"عادية", low:"منخفضة", high:"مرتفعة", urgent:"عاجلة", request_title:"عنوان الطلب", description:"تفاصيل الطلب",
    save_request:"حفظ الطلب", requests_list:"قائمة الطلبات", team_eyebrow:"الفريق", employees_title:"الفنيون والموظفون",
    employee_name:"اسم الفني", employee_role:"الاختصاص / الدور", employee_phone:"الهاتف", employee_email:"البريد الإلكتروني", add_employee:"إضافة فني",
    upload_title:"إضافة صور أو فيديو", media_label:"وصف الصورة أو الفيديو", choose_files:"اختر الملفات", upload_limit:"الصور والفيديو MP4 أو WebM، حتى 50 ميغابايت لكل ملف.",
    upload_button:"رفع إلى الموقع", media_title:"الوسائط المنشورة", config_missing:"تعذر إعداد اتصال Supabase. تحقق من ملف الإعداد.",
    schema_missing:"جداول إدارة الطلبات غير متاحة. تحقق من تطبيق ترحيلات SSTPW Manager في Supabase.",
    signing_in:"جارٍ إرسال رابط الدخول...", magic_link_sent:"إذا كان البريد مسجلاً، تفقد بريدك للحصول على رابط الدخول.",
    login_error:"تعذر إرسال رابط الدخول: ", login_rate_limited:"طلبات كثيرة. انتظر قليلًا ثم أعد المحاولة.",
    admin_only:"هذا الحساب غير مصرح له بإدارة الموقع.", setup_error:"تعذر تهيئة لوحة الإدارة: ", data_error:"تعذر تحميل البيانات: ",
    loading:"جارٍ التحميل...", saving:"جارٍ الحفظ...", saved:"تم الحفظ بنجاح.", upload_success:"تم رفع الملفات بنجاح.",
    upload_error:"تعذر رفع الملف: ", delete_error:"تعذر حذف الملف: ", delete_incomplete:"حُذف الملف من التخزين لكن تعذر حذف سجله: ",
    no_media:"لا توجد وسائط منشورة.", no_requests:"لا توجد طلبات بعد.", no_employees:"لا يوجد فنّيون مسجلون.",
    customer_required:"اسم الحريف مطلوب.", request_required:"عنوان الطلب مطلوب.", employee_required:"اسم الفني والاختصاص مطلوب.",
    request_saved:"تم تسجيل الطلب بنجاح.", employee_saved:"تمت إضافة الفني.", assigned:"تم إسناد الطلب.", status_saved:"تم تحديث حالة الطلب.",
    assign:"إسناد إلى", assign_button:"إسناد", unassigned:"غير مسند", status:"الحالة", priority_label:"الأولوية", service_label:"الخدمة",
    received:"تاريخ الاستقبال", customer:"الحريف", phone:"الهاتف", address:"الموقع", no_description:"لا توجد تفاصيل.",
    new:"جديد", needs_clarification:"يحتاج توضيحًا", site_visit:"معاينة ميدانية", quote_to_prepare:"إعداد عرض سعر",
    awaiting_approval:"في انتظار الموافقة", status_assigned:"مسند", in_progress:"قيد الإنجاز", blocked:"متعطل",
    inspection:"للمراقبة", completed:"مكتمل", closed:"مغلق", update_status:"تحديث الحالة", confirm_delete:"هل تريد حذف هذا الملف من الموقع؟",
    delete:"حذف", file_type:"نوع ملف غير مدعوم.", file_size:"حجم الملف يتجاوز 50 ميغابايت.", label_required:"اكتب وصفًا للوسائط.",
    stats_total:"كل الطلبات", stats_new:"جديدة", stats_progress:"قيد الإنجاز", stats_closed:"مغلقة"
  },
  fr: {
    brand:"Administration SSTPW", back_to_site:"Retour au site", eyebrow:"Espace réservé", title:"Administration SSTPW",
    intro:"Gérez les clients, demandes, employés et médias depuis un seul espace.", setup_warning:"Ne placez jamais la clé service_role dans les fichiers du site.",
    email:"Adresse e-mail", send_magic_link:"Envoyer le lien de connexion", signed_in_as:"Connecté en tant que", sign_out:"Se déconnecter",
    manager_eyebrow:"Gestion des demandes", requests_title:"Demandes clients", refresh:"Actualiser", new_request:"Enregistrer une demande",
    customer_name:"Nom du client", customer_phone:"Téléphone", customer_email:"E-mail", site_address:"Adresse du chantier",
    service_type:"Type de service", building_structure:"Structure / bâtiment", plumbing:"Plomberie", swimming_pool:"Piscines", public_works:"Travaux publics", other:"Autre",
    priority:"Priorité", normal:"Normale", low:"Faible", high:"Élevée", urgent:"Urgente", request_title:"Objet de la demande", description:"Description",
    save_request:"Enregistrer", requests_list:"Liste des demandes", team_eyebrow:"Équipe", employees_title:"Techniciens et employés",
    employee_name:"Nom du technicien", employee_role:"Spécialité / rôle", employee_phone:"Téléphone", employee_email:"E-mail", add_employee:"Ajouter",
    upload_title:"Ajouter des photos ou vidéos", media_label:"Description du média", choose_files:"Choisir les fichiers", upload_limit:"Images et vidéos MP4/WebM, jusqu’à 50 Mo par fichier.",
    upload_button:"Publier", media_title:"Médias publiés", config_missing:"Connexion Supabase indisponible. Vérifiez la configuration.",
    schema_missing:"Les tables de gestion SSTPW sont introuvables. Vérifiez les migrations dans Supabase.",
    signing_in:"Envoi du lien...", magic_link_sent:"Si l’adresse est autorisée, vérifiez votre boîte e-mail.",
    login_error:"Envoi du lien impossible : ", login_rate_limited:"Trop de demandes. Réessayez plus tard.",
    admin_only:"Ce compte n’est pas autorisé à administrer le site.", setup_error:"Initialisation impossible : ", data_error:"Chargement impossible : ",
    loading:"Chargement...", saving:"Enregistrement...", saved:"Enregistré.", upload_success:"Médias publiés.",
    upload_error:"Envoi impossible : ", delete_error:"Suppression impossible : ", delete_incomplete:"Média supprimé du stockage mais ligne non supprimée : ",
    no_media:"Aucun média publié.", no_requests:"Aucune demande pour le moment.", no_employees:"Aucun technicien enregistré.",
    customer_required:"Le nom du client est obligatoire.", request_required:"L’objet est obligatoire.", employee_required:"Nom et spécialité requis.",
    request_saved:"Demande enregistrée.", employee_saved:"Technicien ajouté.", assigned:"Demande affectée.", status_saved:"Statut mis à jour.",
    assign:"Affecter à", assign_button:"Affecter", unassigned:"Non affectée", status:"Statut", priority_label:"Priorité", service_label:"Service",
    received:"Reçue le", customer:"Client", phone:"Téléphone", address:"Chantier", no_description:"Aucune description.",
    new:"Nouvelle", needs_clarification:"À clarifier", site_visit:"Visite à prévoir", quote_to_prepare:"Devis à préparer",
    awaiting_approval:"En attente d’approbation", status_assigned:"Affectée", in_progress:"En cours", blocked:"Bloquée",
    inspection:"À contrôler", completed:"Terminée", closed:"Clôturée", update_status:"Mettre à jour", confirm_delete:"Supprimer ce média ?",
    delete:"Supprimer", file_type:"Type de fichier non accepté.", file_size:"Le fichier dépasse 50 Mo.", label_required:"Ajoutez une description.",
    stats_total:"Toutes", stats_new:"Nouvelles", stats_progress:"En cours", stats_closed:"Clôturées"
  }
};

const bucketName = "sstpw-media";
const maxFileSize = 50 * 1024 * 1024;
const allowedTypes = new Set(["image/jpeg","image/png","image/webp","video/mp4","video/webm"]);
const statuses = ["new","needs_clarification","site_visit","quote_to_prepare","awaiting_approval","assigned","in_progress","blocked","inspection","completed","closed"];
const serviceLabels = {building_structure:"building_structure",plumbing:"plumbing",swimming_pool:"swimming_pool",public_works:"public_works",other:"other"};
let adminLanguage = "ar";
let supabaseClient;
let employeesCache = [];
let requestsCache = [];
const $ = id => document.getElementById(id);
const loginForm = $("loginForm"), uploadForm = $("uploadForm"), dashboard = $("dashboard");
const adminStatus = $("adminStatus"), setupNotice = $("setupNotice"), setupGuide = $("setupGuide");
const adminMediaList = $("adminMediaList"), requestList = $("requestList"), employeeList = $("employeeList");

function text(key) { return adminTranslations[adminLanguage][key] || key; }
function setStatus(message, kind) { adminStatus.textContent = message || ""; adminStatus.className = "admin-status" + (kind ? " is-" + kind : ""); }
function isMissingTableError(error) { return error && (error.code === "PGRST205" || error.code === "42P01"); }
function formatLoginError(error) {
  if (error?.code === "over_request_rate_limit" || error?.code === "over_email_send_rate_limit") return text("login_rate_limited");
  return String(error?.message || "Erreur inconnue");
}
function setLanguage(language) {
  adminLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-admin-i18n]").forEach(el => {
    const key = el.getAttribute("data-admin-i18n");
    if (adminTranslations[language][key]) el.textContent = text(key);
  });
  $("adminLangBtn").textContent = language === "ar" ? "Français" : "العربية";
  if (!dashboard.hidden) { renderRequests(); renderEmployees(); }
}
function safeText(tag, value, className) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  el.textContent = value == null || value === "" ? "—" : String(value);
  return el;
}
function statusLabel(status) { return text(status === "assigned" ? "status_assigned" : status); }
function serviceLabel(service) { return text(serviceLabels[service] || "other"); }
function option(value, label, selected) {
  const el = document.createElement("option"); el.value = value; el.textContent = label; el.selected = !!selected; return el;
}
function statusSelect(current) {
  const select = document.createElement("select"); select.className = "request-status-select";
  statuses.forEach(s => select.append(option(s, statusLabel(s), s === current)));
  return select;
}
function createMediaCard(item) {
  const card = document.createElement("article"); card.className = "admin-media-card";
  const url = supabaseClient.storage.from(bucketName).getPublicUrl(item.storage_path)?.data?.publicUrl;
  const media = item.media_type === "video" ? document.createElement("video") : document.createElement("img");
  if (item.media_type === "video") { media.controls = true; media.preload = "metadata"; media.playsInline = true; }
  else { media.alt = item.label; media.loading = "lazy"; }
  media.src = url || "";
  const label = safeText("p", item.label);
  const remove = safeText("button", text("delete")); remove.type = "button"; remove.addEventListener("click", () => deleteMedia(item));
  card.append(media, label, remove); return card;
}
async function loadMedia() {
  setStatus(text("loading"));
  const {data,error} = await supabaseClient.from("site_media").select("id,storage_path,media_type,label,created_at").order("created_at",{ascending:false});
  if (error) throw error;
  adminMediaList.replaceChildren();
  if (!data?.length) adminMediaList.append(safeText("p",text("no_media")));
  else data.forEach(item => adminMediaList.append(createMediaCard(item)));
  setStatus("");
}
async function deleteMedia(item) {
  if (!window.confirm(text("confirm_delete"))) return;
  try {
    const {error:storageError} = await supabaseClient.storage.from(bucketName).remove([item.storage_path]);
    if (storageError) throw storageError;
    const {error:rowError} = await supabaseClient.from("site_media").delete().eq("id",item.id);
    if (rowError) throw new Error(text("delete_incomplete")+rowError.message);
    await loadMedia();
  } catch(error) { setStatus(text("delete_error")+error.message,"error"); }
}
async function loadEmployees() {
  const {data,error} = await supabaseClient.from("employees").select("id,full_name,role,phone,email,active").order("full_name");
  if (error) throw error;
  employeesCache = data || []; renderEmployees();
}
function renderEmployees() {
  employeeList.replaceChildren();
  if (!employeesCache.length) { employeeList.append(safeText("p",text("no_employees"))); return; }
  employeesCache.forEach(employee => {
    const row = document.createElement("article"); row.className = "employee-row";
    const details = document.createElement("div");
    details.append(safeText("strong",employee.full_name),safeText("span",employee.role),safeText("small",employee.phone || employee.email || ""));
    const state = safeText("span",employee.active ? (adminLanguage === "ar" ? "نشط" : "Actif") : (adminLanguage === "ar" ? "غير نشط" : "Inactif"),"employee-state");
    row.append(details,state); employeeList.append(row);
  });
}
async function loadRequests() {
  const [{data:requests,error:requestError},{data:customers,error:customerError},{data:assignments,error:assignmentError}] = await Promise.all([
    supabaseClient.from("service_requests").select("id,request_code,customer_id,service_type,title,description,site_address,priority,status,received_at").order("received_at",{ascending:false}),
    supabaseClient.from("customers").select("id,name,phone,email"),
    supabaseClient.from("assignments").select("id,request_id,employee_id,status").neq("status","cancelled")
  ]);
  if (requestError) throw requestError;
  if (customerError) throw customerError;
  if (assignmentError) throw assignmentError;
  const customerMap = new Map((customers || []).map(c=>[c.id,c]));
  const employeeMap = new Map(employeesCache.map(e=>[e.id,e]));
  const assignmentMap = new Map();
  (assignments || []).forEach(a=>{ if(!assignmentMap.has(a.request_id)) assignmentMap.set(a.request_id,[]); assignmentMap.get(a.request_id).push({...a,employee:employeeMap.get(a.employee_id)}); });
  requestsCache = (requests || []).map(r=>({...r,customer:customerMap.get(r.customer_id),assignments:assignmentMap.get(r.id)||[]}));
  renderRequests();
}
function renderStats() {
  const stats = [
    ["stats_total",requestsCache.length],
    ["stats_new",requestsCache.filter(r=>r.status==="new").length],
    ["stats_progress",requestsCache.filter(r=>r.status==="in_progress").length],
    ["stats_closed",requestsCache.filter(r=>r.status==="closed").length]
  ];
  const root = $("requestStats"); root.replaceChildren();
  stats.forEach(([label,value])=>{const card=document.createElement("div");card.className="request-stat";card.append(safeText("span",String(value)),safeText("small",text(label)));root.append(card);});
  $("requestCount").textContent = String(requestsCache.length);
}
function renderRequests() {
  if (!$("requestStats")) return;
  renderStats(); requestList.replaceChildren();
  if (!requestsCache.length) { requestList.append(safeText("p",text("no_requests"))); return; }
  requestsCache.forEach(request=>{
    const card=document.createElement("article"); card.className="request-card";
    const top=document.createElement("div");top.className="request-card-top";
    const heading=document.createElement("div");
    const code = request.request_code ? "SSTPW-"+String(request.request_code).padStart(5,"0") : "SSTPW";
    heading.append(safeText("strong",code+" · "+request.title),safeText("span",request.customer?.name || "—","request-customer"));
    const badge=safeText("span",statusLabel(request.status),"request-badge status-"+request.status);
    top.append(heading,badge);
    const meta=document.createElement("div");meta.className="request-meta";
    meta.append(safeText("span",text("service_label")+": "+serviceLabel(request.service_type)),safeText("span",text("priority_label")+": "+text(request.priority)),safeText("span",text("received")+": "+new Date(request.received_at).toLocaleDateString(adminLanguage==="ar"?"ar-TN":"fr-TN")));
    if(request.customer?.phone) meta.append(safeText("span",text("phone")+": "+request.customer.phone));
    if(request.site_address) meta.append(safeText("span",text("address")+": "+request.site_address));
    const description=safeText("p",request.description || text("no_description"),"request-description");
    const controls=document.createElement("div");controls.className="request-controls";
    const status=statusSelect(request.status);
    const update=safeText("button",text("update_status"),"secondary-btn");update.type="button";
    update.addEventListener("click",async()=>{update.disabled=true;try{const {error}=await supabaseClient.from("service_requests").update({status:status.value}).eq("id",request.id);if(error)throw error;setStatus(text("status_saved"),"success");await loadRequests();}catch(e){setStatus(text("data_error")+e.message,"error");}finally{update.disabled=false;}});
    const assignSelect=document.createElement("select");assignSelect.append(option("","— "+text("assign")+" —"));
    employeesCache.filter(e=>e.active).forEach(e=>assignSelect.append(option(e.id,e.full_name+" · "+e.role)));
    const assignButton=safeText("button",text("assign_button"),"secondary-btn");assignButton.type="button";
    assignButton.addEventListener("click",async()=>{if(!assignSelect.value){setStatus(text("employee_required"),"error");return;}assignButton.disabled=true;try{
      const {error:insertError}=await supabaseClient.from("assignments").insert({request_id:request.id,employee_id:assignSelect.value,instructions:"يرفع الفني تقاريره إلى المدير. جميع اتصالات الحريف تتم عبر المدير."});
      if(insertError)throw insertError;
      const {error:updateError}=await supabaseClient.from("service_requests").update({status:"assigned"}).eq("id",request.id);
      if(updateError)throw updateError;
      setStatus(text("assigned"),"success");await loadRequests();
    }catch(e){setStatus(text("data_error")+e.message,"error");}finally{assignButton.disabled=false;}});
    controls.append(status,update,assignSelect,assignButton);
    if(request.assignments.length){const assigned=safeText("p",text("assign")+": "+request.assignments.map(a=>a.employee?.full_name || "—").join(", "),"assigned-summary");card.append(top,meta,description,assigned,controls);}
    else card.append(top,meta,description,controls);
    requestList.append(card);
  });
}
async function saveRequest(event) {
  event.preventDefault(); const form=$("requestForm"), data=new FormData(form);
  const name=String(data.get("customer_name")||"").trim(), title=String(data.get("title")||"").trim();
  if(!name){setStatus(text("customer_required"),"error");return;} if(!title){setStatus(text("request_required"),"error");return;}
  const button=form.querySelector('button[type="submit"]');button.disabled=true;setStatus(text("saving"));
  let customerId=null;
  try{
    const {data:customer,error:customerError}=await supabaseClient.from("customers").insert({name,phone:String(data.get("customer_phone")||"").trim()||null,email:String(data.get("customer_email")||"").trim()||null,address:String(data.get("site_address")||"").trim()||null}).select("id").single();
    if(customerError)throw customerError; customerId=customer.id;
    const {error:requestError}=await supabaseClient.from("service_requests").insert({
      customer_id:customerId,service_type:data.get("service_type"),title,description:String(data.get("description")||"").trim()||null,
      site_address:String(data.get("site_address")||"").trim()||null,priority:data.get("priority")||"normal"
    });
    if(requestError){await supabaseClient.from("customers").delete().eq("id",customerId);throw requestError;}
    form.reset();setStatus(text("request_saved"),"success");await loadRequests();
  }catch(error){setStatus(text("data_error")+error.message,"error");}
  finally{button.disabled=false;}
}
async function saveEmployee(event) {
  event.preventDefault();const form=$("employeeForm"),data=new FormData(form);
  const full_name=String(data.get("full_name")||"").trim(),role=String(data.get("role")||"").trim();
  if(!full_name||!role){setStatus(text("employee_required"),"error");return;}
  const button=form.querySelector('button[type="submit"]');button.disabled=true;
  try{
    const {error}=await supabaseClient.from("employees").insert({full_name,role,phone:String(data.get("phone")||"").trim()||null,email:String(data.get("email")||"").trim()||null});
    if(error)throw error;form.reset();setStatus(text("employee_saved"),"success");await loadEmployees();await loadRequests();
  }catch(error){setStatus(text("data_error")+error.message,"error");}
  finally{button.disabled=false;}
}
async function uploadFiles(event) {
  event.preventDefault();const formData=new FormData(uploadForm);
  const label=String(formData.get("label")||"").trim();
  const files=Array.from(formData.getAll("files")).filter(f=>f instanceof File&&f.size>0);
  if(!label){setStatus(text("label_required"),"error");return;}
  if(!files.length||files.some(f=>!allowedTypes.has(f.type))){setStatus(text("file_type"),"error");return;}
  if(files.some(f=>f.size>maxFileSize)){setStatus(text("file_size"),"error");return;}
  const button=uploadForm.querySelector('button[type="submit"]');button.disabled=true;setStatus(text("loading"));
  try{
    for(const file of files){
      const extension=({ "image/jpeg":"jpg","image/png":"png","image/webp":"webp","video/mp4":"mp4","video/webm":"webm"})[file.type];
      const path=(crypto.randomUUID?crypto.randomUUID():Date.now()+"-"+Math.random().toString(16).slice(2))+"."+extension;
      const {error:uploadError}=await supabaseClient.storage.from(bucketName).upload(path,file,{cacheControl:"3600",upsert:false,contentType:file.type});
      if(uploadError)throw uploadError;
      const {error:insertError}=await supabaseClient.from("site_media").insert({storage_path:path,media_type:file.type.startsWith("video/")?"video":"image",label});
      if(insertError){await supabaseClient.storage.from(bucketName).remove([path]);throw insertError;}
    }
    uploadForm.reset();await loadMedia();setStatus(text("upload_success"),"success");
  }catch(error){setStatus(text("upload_error")+error.message,"error");}
  finally{button.disabled=false;}
}
async function requireAdmin(session) {
  const {data,error}=await supabaseClient.from("site_admins").select("user_id").eq("user_id",session.user.id).maybeSingle();
  if(error)throw error;
  if(!data){await supabaseClient.auth.signOut();throw new Error(text("admin_only"));}
  loginForm.hidden=true;dashboard.hidden=false;$("adminEmailLabel").textContent=session.user.email||"";
  await Promise.all([loadMedia(),loadEmployees(),loadRequests()]);
}
async function initializeAdmin() {
  const client=typeof window.createSstpwSupabaseClient==="function"?window.createSstpwSupabaseClient():null;
  if(!client){loginForm.hidden=true;dashboard.hidden=true;setupGuide.hidden=false;setupNotice.textContent=text("config_missing");return;}
  supabaseClient=client;loginForm.hidden=false;
  const [{error:mediaError},{error:requestError}]=await Promise.all([
    supabaseClient.from("site_media").select("id").limit(1),
    supabaseClient.from("service_requests").select("id").limit(1)
  ]);
  if(isMissingTableError(mediaError)||isMissingTableError(requestError)){loginForm.hidden=true;dashboard.hidden=true;setupGuide.hidden=false;setupNotice.textContent=text("schema_missing");return;}
  if(mediaError)throw mediaError;if(requestError)throw requestError;
  const callbackUrl=new URL(window.location.href),authCode=callbackUrl.searchParams.get("code");
  if(authCode){const {error}=await supabaseClient.auth.exchangeCodeForSession(authCode);if(error)throw error;callbackUrl.searchParams.delete("code");window.history.replaceState({},document.title,callbackUrl.pathname+callbackUrl.search+callbackUrl.hash);}
  const {data,error}=await supabaseClient.auth.getSession();if(error)throw error;
  if(data.session)await requireAdmin(data.session);else{loginForm.hidden=false;dashboard.hidden=true;}
}
$("adminLangBtn").addEventListener("click",()=>setLanguage(adminLanguage==="ar"?"fr":"ar"));
loginForm.addEventListener("submit",async event=>{
  event.preventDefault();const button=loginForm.querySelector('button[type="submit"]');button.disabled=true;setStatus(text("signing_in"));
  try{
    const email=String(new FormData(loginForm).get("email")||"").trim(),redirectUrl=new URL(window.location.href);
    redirectUrl.search="";redirectUrl.hash="";
    const {error}=await supabaseClient.auth.signInWithOtp({email,options:{shouldCreateUser:false,emailRedirectTo:redirectUrl.toString()}});
    if(error)throw error;loginForm.reset();setStatus(text("magic_link_sent"),"success");
  }catch(error){setStatus(text("login_error")+formatLoginError(error),"error");}
  finally{button.disabled=false;}
});
$("signOutBtn").addEventListener("click",async()=>{
  try{const {error}=await supabaseClient.auth.signOut();if(error)throw error;dashboard.hidden=true;loginForm.hidden=false;loginForm.reset();setStatus("");}
  catch(error){setStatus(text("setup_error")+error.message,"error");}
});
$("refreshBtn").addEventListener("click",()=>loadMedia().catch(e=>setStatus(text("data_error")+e.message,"error")));
$("refreshRequestsBtn").addEventListener("click",()=>Promise.all([loadEmployees(),loadRequests()]).catch(e=>setStatus(text("data_error")+e.message,"error")));
$("refreshEmployeesBtn").addEventListener("click",()=>loadEmployees().catch(e=>setStatus(text("data_error")+e.message,"error")));
$("requestForm").addEventListener("submit",saveRequest);
$("employeeForm").addEventListener("submit",saveEmployee);
uploadForm.addEventListener("submit",uploadFiles);
setLanguage(adminLanguage);
initializeAdmin().catch(error=>setStatus(text("setup_error")+error.message,"error"));
