{
 const stack='https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/stck_mgr_ha/b_1712_stck_mgr_ha_9300_cg.pdf'
 const upgrade='https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/release_notes/ol-17-12-9300/upgrading_the_switch_software.html'
 const platform='Catalyst 9300 · IOS XE Dublin 17.12.x guide · physical lab only for stack behavior'
 window.addCases('cisco','Catalyst lifecycle and recovery',[
 {
 id:'c9300-install-gate',title:'Separate IOS XE activation from final acceptance',platform,source:upgrade,
 why:'An install-mode package can be added without running it. Activation can interrupt service and reload the stack. Commit changes which installed software persists. Combining these operations removes an opportunity to verify before commitment. A running-config backup alone cannot reverse an incompatible image.',
 flow:'Approved image → verify image and capacity on every member → add → activate and reload → prove service and remaining recovery time → commit or recover.',
 config:'LAB RUNBOOK · disruptive. Execute one reviewed step at a time.\n1. Replace the placeholder with the verified local filename.\ninstall add file flash:<approved-image>.bin\n2. Stop and inspect staging on every member. With console and recovery window ready, use the release-supported activation workflow.\ninstall activate\n3. Only on the successful acceptance branch, after checking any abort timer:\ninstall commit',
 verify:'show version\nshow boot\nshow switch\nshow install summary\nshow switch stack-ports summary\nshow etherchannel summary',
 expected:'Before activation every serial is present and the approved package is staged. After activation every expected member must be Ready on the target version. A separate commit should leave the target activated and committed. Verify the boot path independently.',
 fault:'During the maintenance window the active member responds, but member 3 is missing and cameras on its ports remain offline.',
 diagnose:'Freeze commitment. Capture the missing member console, compare boot variable, package presence, hardware compatibility and join state. Distinguish an installation failure from a stack cable fault. Check remaining timer and recovery budget before spending time on repair. A healthy management address is only one probe.',
 lab:'Tabletop a three-member stack. Use a 60-minute window, 18-minute measured recovery and 7-minute validation reserve. At minute 31 member 3 is absent. Calculate the last rollback start at minute 35, then cap investigation at any earlier platform timer deadline. Require OOB evidence, access-port power, NAC and application checks.',
 rollback:'Before commit, where supported and reachable, install rollback to committed returns to the last committed installation and can reload the device. Confirm applicability on the actual source and target train. For an unreachable member follow its supported console recovery procedure. After commit plan a validated downgrade separately.',
 qa:[['What changes after install commit?','The target becomes the committed recovery reference. The previous image is no longer the obvious destination of rollback to committed. Keep a supported downgrade plan and intact artifacts.'],['Why can a stack upgrade pass show version yet fail acceptance?','The responding member can run the correct build while a missing switch, one-sided bundle or unpowered AP affects service. Match expected serials, ports and service probes to the baseline.'],['Which evidence belongs in a multi-country pilot report?','Record hardware variant, source and target maintenance release, actual interruption, rejoin time, application evidence and remaining rollback margin. Separate local cabling defects from repeatable software regressions.']]
 },
 {
 id:'c9300-next-boot',title:'Detect a stale boot target before the next power cycle',platform,source:upgrade,
 why:'The running version and the next boot target are different observations. A converted installation may look healthy until the next reload references a removed bundle, a missing provisioning file or manual boot.',
 flow:'Boot variable → packages.conf on local flash → referenced package set → IOS XE startup → stack join. Inspect the chain per member.',
 config:'Only on a disposable install-mode switch with verified packages.conf, complete package set and console access. Record original BOOT settings before editing.\nconfigure terminal\nno boot system\nboot system flash:packages.conf\nno boot manual\nend\nshow boot\nReview before saving the intended configuration.',
 verify:'show version\nshow boot\ndir flash:\ndir flash-2:\nshow running-config | include boot system',
 expected:'The next reload points to flash:packages.conf and manual boot is disabled. flash-2: applies only to a stack with that member. Verify all referenced packages exist on the relevant local storage.',
 fault:'A post-upgrade review finds the new image running but next boot still references an older .bin.',
 diagnose:'Check current install versus bundle mode before editing. Compare current and next-reload boot values, saved configuration and member storage. Do not repair a bundle-mode system by pointing to an unverified provisioning file.',
 lab:'Create a worksheet for two members. Member 1 has a complete installed set and correct target. Member 2 lacks a referenced package. Decide which observation must block a reload. Rehearse a corrected next-boot setting only on a complete licensed lab switch.',
 rollback:'If checks fail before reload restore the recorded boot settings and verify the intended saved state. Do not remove the last working package set during triage.',
 qa:[['Why defer cleanup even when flash space is tight?','Removing inactive packages can eliminate recovery choices. Identify exactly what belongs to the active and fallback sets, retain approved off-box images and follow the release-specific cleanup sequence.'],['Does a valid packages.conf filename prove bootability?','No. Verify referenced files, package integrity, local availability on members and platform compatibility. A file listing provides only one layer of evidence.']]
 },
 {
 id:'c9300-member-preflight',title:'Prequalify a replacement against a stack with a version mismatch',platform,source:stack,
 why:'A spare can have compatible front-panel density yet a different software provisioning mode, feature support or stacking family. A provisioned member entry can also survive without a physical switch. Treat the expected inventory as an independent acceptance source.',
 flow:'Spare console → identify PID and software mode → align with lab stack → powered-down cabling under approved procedure → boot → verify role, member number and port mapping.',
 config:'Replacement worksheet\nSlot 3: approved C9300 model, serial LAB-OLD, 48 access ports\nSpare: serial LAB-NEW, same validated model, older lab build\nExpected stack: members 1 and 2 healthy, slot 3 provisioned\nHold attachment until software and hardware checks pass.',
 verify:'show switch\nshow switch detail\nshow inventory\nshow version\nshow switch stack-ports summary',
 expected:'Exactly one physical LAB-NEW in expected slot 3, compatible release, Ready state and reciprocal stack neighbors. A provisioned record alone fails this test.',
 fault:'After a replacement the former member number appears in configuration but no endpoint on the spare is reachable.',
 diagnose:'Compare the provisioned entry to live inventory and console. A version mismatch requires a supported software alignment path. Check install mode and automatic upgrade eligibility rather than assuming it will work. If the member is Ready under another number, inspect interface configuration ownership before moving cables.',
 lab:'Use the worksheet to distinguish absent, incompatible and wrong-number cases. For each write one decisive observation and the owner of the corrective action. On a disconnected bench verify an approved spare and map a single test port before releasing the full patch schedule.',
 rollback:'Stop the join attempt on unexpected stack behavior. Follow the platform procedure with members powered off for physical addition or removal. Restore the verified original topology and compare active and standby roles before retrying.',
 qa:[['Why would a Ready replacement still be unsafe to reconnect?','The slot and inherited interface configuration can be wrong. Check access VLAN, voice VLAN, authentication, PoE and uplink role against the old port map.'],['What must a central spare inventory store?','Record exact model, serial, uplink module, stack cable compatibility, software build, install mode and last validated boot. Keep a record of compatible site cohorts and independent console access.']]
 },
 {
 id:'c9300-ring-change',title:'Predict partitions during a StackWise cable intervention',platform,source:stack,
 why:'The Ethernet uplink graph and the stack interconnect graph are independent. A member can have a working uplink while its only stack path depends on the very cable scheduled for maintenance.',
 flow:'M1 — M2 — M3 — M4 — M1. Existing defect between M4 and M1 leaves a chain. A new break between M2 and M3 separates the first two members from the last two.',
 config:'Offline maintenance fixture\nM1/P1 ↔ M2/P2 OK\nM2/P1 ↔ M3/P2 OK, planned service\nM3/P1 ↔ M4/P2 OK\nM4/P1 ↔ M1/P2 DOWN\nActive M1, standby M2, upstream members M1 and M4.',
 verify:'show switch\nshow switch stack-ports summary\nshow switch stack-ring speed\nshow etherchannel summary',
 expected:'The recorded graph has one remaining path across M2–M3. Taking that cable out partitions the stack. With the original ring restored a single link removal leaves a connected chain.',
 fault:'All members are Ready, so a field team requests immediate approval to replace a second suspect stack cable.',
 diagnose:'Compare reciprocal neighbors, cable presence, link state, synchronization and observed change counters. Map active and standby placement to the predicted fragments. Determine which access ports and uplink members would be stranded. Never intentionally reproduce the split on production hardware.',
 lab:'Use the four-node fixture and cross out each cable in turn. Recalculate components with M1–M4 still down and once restored. Compare with an independent uplink drawing. Explain why the two uplinks do not preserve stack control connectivity.',
 rollback:'Defer the second intervention. Restore the original broken adjacency using a supported physical procedure and verify the complete ring before approving any further work.',
 qa:[['Can two working upstream links protect a partitioned stack?','They carry Ethernet traffic and do not replace the proprietary stack interconnect. A partition can disrupt logical identity and coordination even if both optics have carrier.'],['What would you require after recabling besides green LEDs?','Record the complete neighbor map, stable link-change counters, expected ring bandwidth and roles. Verify LACP members, PoE endpoints and fresh user traffic against baseline.']]
 }
 ])
}
