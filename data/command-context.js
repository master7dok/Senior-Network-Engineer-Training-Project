// Conservative display hints. These do not parse device syntax or grant permission.
window.blockContext=function(b){
 const code=b.code
 if(/^\s*(?:reload|reboot|request system (?:reboot|software)|erase |clear (?:ip |bgp|session|counters|crypto)|execute (?:reboot|restore)|install (?:add|activate)|shutdown\b|terraform (?:destroy|apply)|no (?:router|interface) )/im.test(code))return 'disruptive'
 if(/^\s*(?:debug |diagnose (?:debug (?:enable|flow|application)|sniffer)|tcpdump |monitor traffic |capture |packet-diag )/im.test(code))return 'capture'
 if(b.file)return 'file'
 if(/^\s*(?:config(?:ure)? (?:system |firewall |router |vpn |terminal|vdom|switch|log |webfilter )|interface |router (?:bgp|ospf|eigrp|isis)|set (?:interfaces|protocols|policy-options|routing-options|security |system |vlans )|ip (?:route |prefix-list |address |access-list |link set )|route-map |vlan [0-9]+|spanning-tree |set rulebase |aws ec2 create-|az network \S+ create |gcloud compute \S+ create )/im.test(code))return 'config'
 const lines=code.split('\n').map(l=>l.trim()).filter(l=>l&&!l.startsWith('#')&&!l.startsWith('!'))
 if(lines.length&&lines.every(s=>/^(?:show |get (?:system|router|vpn) |display |ip (?:route get |addr show|neigh show)|aws [\w-]+ (?:describe-|list-)|gcloud compute [\w-]+ (?:describe|list)\b)/i.test(s)&&!/[;&>`$]|\|\s*(?:save|redirect|tee|append)/.test(s)))return 'inspect'
 return 'mixed'
}
window.commandContextLabel=function(b,lang){
 const labels={
 disruptive:['Potentially disruptive · reserve recovery time','Ryzyko przerwy · zaplanuj odtworzenie','Ризик перерви · залиште час на відновлення'],
 capture:['Diagnostics · bound collection and stop promptly','Diagnostyka · ogranicz zbieranie danych i zatrzymaj po teście','Діагностика · обмежте збір даних і зупиніть після тесту'],
 file:['Download · inspect before use','Plik · sprawdź przed użyciem','Файл · перевірте перед використанням'],
 config:['Configuration · snapshot first','Konfiguracja · zapisz stan początkowy','Конфігурація · збережіть початковий стан'],
 inspect:['Inspection syntax · protect sensitive output','Odczyt · chroń dane poufne','Перегляд · захищайте конфіденційні дані'],
 mixed:['Mixed procedure or sample · review each line','Procedura lub przykład · sprawdź każdy wiersz','Процедура або приклад · перевірте кожен рядок']
 }
 const i=['en','pl','uk'].indexOf(lang)
 return ['Lab only','Tylko laboratorium','Лише лабораторія'][i]+' · '+labels[blockContext(b)][i]
}
