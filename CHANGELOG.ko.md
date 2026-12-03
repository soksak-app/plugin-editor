# 변경 기록

[English](CHANGELOG.md)

- E71: version 0.0.31가 릴리즈됐다.
- E72: `engines.soksak`은 member `maker`를 읽는 첫 core release인 `^0.0.61`이다.
- E71: version은 0.0.31이고, registry format 4 build가 목록에 오른 최신 version에서 읽는 `plugin.json`의 `maker` 필드를 release한다.
- E70: package.json의 repository 필드는 registry가 요구하는 https://github.com/soksak-app/plugin-editor 형식이다.
- F1250-6: `plugin.json`이 `maker`를 `soksak`으로 선언한다. 배포 조직의 publisher다.
- E47: F502-13의 core release는 core 0.0.40이며, registry가 version 0.0.26과 함께 올린다(E48). 따라서 해당 row는 완료다.
- E61: scripts/check-stand-ins.mjs는 test/stand-ins.json 보류 목록 밖에서 시험과 기록의 stand-in에 실패한다. 예외를 던지는 formatter는 tracked fixture이고, page module이 fetch를 부르지 않으므로 fetch 감시를 지웠다.
- E69: version은 0.0.30이고, E68를 `engines.soksak` `^0.0.41`로 release한다.
- E68: `package.json`은 `ui/view.js`가 import하는 `ui/view-context.js`를 배포하고, `test/pack.test.mjs`는 배포되는 module의 상대 import를 `acorn`과 `acorn-walk`로 읽어 `pnpm pack --dry-run`의 파일 목록과 비교한다. Red: test가 `ui/view.js imports ./view-context.js, which the release does not hold`를 보고했다. Green: test가 통과하고, `make test`의 test 157개도 통과한다.
- E67: version은 0.0.29이고, E66를 `engines.soksak` `^0.0.41`로 release한다.
- E66-1: editor 해제는 앞 단계가 실패해도 각 단계(진단, theme 구독, sidecar 요청, view, exposure)를 실행하고 실패들을 함께 던진다. Red: `a failing diagnostic disposal still records the close and disposes the exposure of the closed editor` 가 `the closed editor did not record its close` 로 실패했다. Green: 통과한다.
- E66: 플러그인은 plugin API 에 대한 의존을 선언하지 않는다. `@soksak/plugin-api` 를 `package.json` 과 `pnpm-lock.yaml` 에서 제거했고, test script 는 page 의 세 지정자를 `test/fixtures/plugin-api/` 의 fixture 모듈로 해석하는 resolve hook `test/fixtures/plugin-api/register.mjs` 를 읽는다. fixture 는 각 호출을 기록하고 시험이 마련한 대로 답한다. wire fixture `test/fixtures/host.mjs` 는 `test/fixtures/page-view.mjs` 로 바뀌었다. 시험은 page 가 plugin API 에 하는 호출을 단언한다. 삭제한 단언: view runtime 이 record 에 더하는 `surface`, bridge 의 batch 오류 경로, status watch 의 changed 호출과 version, 공유 frame observer 의 대상과 disconnect, host 가 던진 값을 Error 로 바꾸는 변환. `pnpm test` 는 156 중 156 을 통과한다(이전 147).
- E65: version은 0.0.28이고, E64을 release한다.
- E64: 시험은 `openPageView` 로 여는 `test/fixtures/host.mjs` 로 view host 에 답한다. fixture 는 jsdom window 와 start 값을 만들고, 각 `sok-view` 호출에 docs/spec/native-surfaces.md 의 view wire 로 답하며, ready 메시지 뒤에 theme 을 보내고, sidecar 세션을 경로로 연결하며, page 의 batch 를 기록한다. 시험은 더 이상 `@soksak/plugin-api/testing` 을 import 하지 않아, core 의 view host 변경이 시험 결과를 바꾸지 않는다. 기대값은 그대로이며 `pnpm test` 는 147 개 중 147 개를 통과한다. 변경 전 tree 도 같았다. 한 reload 시험은 writer 가 답보다 먼저 보낼 수 있으므로 기록이 log 에 나타날 때까지 기다린다. 한 workflow 검사의 이름은 더 이상 시험 host 를 말하지 않는다. `ui/` 에서 결함은 발견되지 않았다.
- E63: version은 0.0.27이고, E62을 `engines.soksak` `^0.0.41`로 release한다.
- E62-3: 각 content frame 기록은 event catalog 가 요구하는 view 의 surface 를 담는다. SDK view log 가 `window.sokSurface` 의 surface 를 각 기록에 더하므로 plugin 기록은 바뀔 필요가 없다. Red (SDK 변경 전): frame payload 가 catalog 검사에서 `must have required property 'surface'` 로 실패했고, 기록의 `surface` 는 `editor-1` 대신 `undefined` 였다. Green: content-frame 시험이 원래의 stop, restart, dispose assertion 과 함께 통과한다. Probe 의 정확한 clock 값은 값 관계로 바뀌었으며, 그 이유는 시험 주석에 적었다.
- E62-2: `core.file.place` 를 기다리는 저장은 editor 가 닫힐 때 `the editor closed before the file was placed` 로 거부되며, 닫힌 view 가 받을 수 없는 답을 더 기다리지 않는다. Red: 이전 page 에서 place 대기 close 시험 두 개가 저장이 끝나지 않아 시간 초과로 실패했다. Green: 복원한 `/editor closed/` 거부와 함께 두 시험이 통과한다.
- E62-1: view page 는 `pagehide` 에서 editor 를 dispose 하므로, close 가 기록되고 watch 가 view 와 함께 끝난다. Red: 변경 전 page 에서 `the view page disposes the editor on pagehide, so the close is recorded` 가 실패했다. 기대값 `[{ path: 'src/main.js', pending: 0 }]` 대신 `[]` 이 나왔는데, close 가 실행되지 않았기 때문이다. Green: 수정한 page 가 같은 시험을 통과한다.
- E62: 시험은 `package.json` 이 고정한 SDK release 와 그 view 시험 host 를 쓴다. 이전 시험의 SDK·host 사본과 복사된 contract case 는 제거한다. plugin 은 `engines.soksak` 의 version 으로만 core 에 의존한다. 시험은 `openView` 로 page 를 열고, fixture process 로 files sidecar 를 읽으며, page 의 batch 기록을 확인한다. Context module 은 `ui/view-context.js` 이므로 시험은 page 를 실행하지 않고 이를 import 한다. Page 의 command 기록은 error class(`plugin.editor.command` 의 `class` 필드)를 담는데, 호출자는 이를 받지 못한다. 이 시험은 이전 page 에서 `RangeError` 자리에 `undefined` 가 나와 실패했다. `test/build-test.test.mjs` 는 build 규칙을 시험한다. SDK import 는 유지되고, 선언되지 않은 UI package 와 UI source 를 가리키는 test import 는 거부되며, shared module 은 목록에 있어야 한다. 결과: `pnpm test` 가 145개 중 135개 통과하고, 사유를 적은 명시적 `todo` 10개가 있으며, 실패는 없다.
  Package 는 core release 0.0.41(`@soksak/plugin-api` 0.0.41)을 고정하고 `engines.soksak` 으로 `^0.0.41` 을 선언한다. 0.0.41 이 content_frame 기록이 요구하는 view surface 를 더하기 때문이다(E62-3).
- E48: version은 0.0.26이며, `engines.soksak` `^0.0.40`과 함께 E47를 release한다.
- E60: call model 이 core 0.0.40 의 call layer 를 따른다. call 은 답, cancel, 상대의 끝으로 끝나고 model 은 timer 를 시작하지 않는다. `calls.json` copy 와 digest 는 그 core 의 file 이다. editor 는 대신된 watch read 를 버릴 때 `plugin.editor.watch.superseded` 를 기록한다. test 는 event 로 기다리고 시간 한도를 선언하지 않으며, test script 가 runner limit 120000 ms 를 둔다. Red: 네 `calls.end.*` 재생과 bridge cancel test 가 이전 model 에서 실패했고, 대신된 read 의 test 여섯 개가 runner limit 에서 실패했다. Green: 215개 중 215개 통과한다.
- E58: 실제 임시 파일, 운영체제 알림과 별도 JSONL fixture process를 쓰는 editor 통합 case 다섯 개를 추가했다. 멈춘 write, 외부 충돌/reload, save/reload 뒤 오래된 read와 dispose에서 실제 disk bytes와 tab 보고를 확인한다. 현재 core range, kit, history 검사, contract copy와 SDK replay 선언을 유지하면서 shared 소비자 host를 현재 `exposure.element` interface로 등록한다. 통합 Red: host 수정 전 기존 save test가 `expose.element is not a function`으로 실패했다. Green: 집중 contract, 소비자, helper test 156개가 통과하고 정상 filesystem baseline은 5/5 통과하며, 실제 editor 변이 대상 세 개 모두 지정한 동작 assertion에서 실패하고 cleanup을 확인한다. 최종 `pnpm test`는 skip과 취소 없이 215/215 통과하고 `make check`도 통과한다. Editor dispose와 host 측 자원 정리는 별도 책임을 유지한다. Fixture 소유 Red/Green은 close 전과 진행 중의 종료를 별도로 다룬다. Adapter는 종료 signal을 보존하고 모든 close 대기를 취소하며 비처리 rejection이나 임시 directory를 남기지 않는다. E50은 core 호환성을, E58은 filesystem 통합을 맡는다. 이 coverage는 native application을 검증하지 않는다.
- E57: 중복 SDK 이름 source test만 제거했다. Fixture 여섯 개가 실제 test builder를 실행하고 유효한 출력 module을 import하며, 독립 source 검사 네 개는 유지한다. 검증: 집중 test 10/10이 통과한다. 임시 복사본에서 build SDK guard를 끄면 금지 import test 네 개가 모두 실패하고 대조군 두 개는 통과한다. 변경 전 build도 이 입력을 거부했으므로 runtime 결함 수정이 아니라 test 통합이다. E55–E57 뒤 최종 검증: `pnpm test`가 skip 없이 193/193 통과하고 `make check`도 통과한다.
- E56: 대체된 watch/save 응답을 무시하고 save와 겹친 read를 갱신하며, 최신 disk 충돌을 보존하고 dispose 뒤의 늦은 tab 갱신과 write를 막는다. Red: 통제된 case 26개가 응답 순서와 dispose 실패를 드러냈으며, 수정 중 발견한 pending watch와 초기화 회귀도 포함한다. Green: 해당 case와 기존 save, watch, cleanup, 줄바꿈 case 13개가 통과한다. 반론 review로 reload, 겹친 첫 저장, naming과 초기화 coverage를 추가했으며 native 동시성은 실행하지 않았다.
- E55: save가 실제로 쓴 문서를 기억하므로 기존 파일 저장과 첫 저장 중의 편집이 tab 경계에서 수정 상태를 유지한다. Red: 통제된 지연 응답 두 case가 true 대신 false를 보고했다. Green: 두 case와 기존 save, conflict, watch, 줄바꿈 case 아홉 개가 함께 통과한다.
- E54: core 호환성 문서가 `^0.0.40`은 core 0.0.40부터 그 뒤의 모든 0.0 release를 허용한다고 적고, test가 이를 요구한다. Red: 이전 문장에서 test가 실패했다. Green: 통과한다.
- E47: core 0.0.35부터 0.0.39까지는 F502-13 없이 release되어 `exposes.element`를 거부하므로, `engines.soksak`은 F502-13의 core release인 `^0.0.40`이다. Red: version test가 `^0.0.39`에서 실패했다. Green: 통과한다.
- E53: `expose.json` 사본과 digest는 core main의 파일이고, exposure model은 `element.rect`에서 core의 규칙으로 element의 role을 답한다. Red: `expose.element.act-rect-and-refusals` replay가 `role` 없이 실패했고, role test가 이전 규칙에서 실패했다. Green: 통과한다.
- E52: push check와 CI가 kit의 체크리스트 이력 검사를 실행한다. `package.json`이 KR14와 KR15를 담은 kit 0.0.14를 pin하고, `make check-push`가 push 범위에 `sok-check docs --range`를 실행하며, CI가 event의 범위에 `make check-push`를 실행한다. Red: 변경 전 Makefile과 `ci.yml`에서 push check test가 실패했다. Green: 통과한다.
- P21: core 호환 문서가 `package.json`이 선언한 범위 `^0.0.39`을 적는다.
- E47: `plugin.json`은 `exposes.element`를 선언하고, page는 `expose.element`를 호출하며, `engines.soksak`은 `^0.0.35`이고, plugin API case 사본은 core F502-13의 파일이다. 그 release는 F502-13의 core release와 KR19의 records kit release를 기다린다. Red: 변경 전 source에서 바뀐 test 100개 중 54개가 실패했고, 그중 44개는 `expose.dom is not a function`으로 실패했다. Green: 통과한다.
- E51: `contract-copies.json`이 contract 사본 아홉 개를 SHA-256과 함께 선언하고, release가 이를 담으며, test가 사본과 비교한다. Red: 선언이 없어 test가 실패했다. Green: 통과한다.
- E50: core 호환성 문서는 package가 선언한 범위 `^0.0.34`를 적고, test가 두 문서를 `engines.soksak`과 비교한다. Red: test가 `^0.0.34`에 대한 `^0.0.24`로 실패했다. Green: 통과한다.
- E49: `scripts/test-sdk.json`의 case 목록을 읽는다. test는 나열된 각 사본이 있고, 그 surface가 그 export를 가리키며, replay test가 나열된 file을 table을 거쳐 정확히 재생하는지 확인한다. `observeViewDocumentFrames`는 case file을 나열하지 않고, 쓰이지 않는 사본 `diagnostics.json`은 제거된다. Red: surface test가 surface가 `validateDiagnostics`인 `diagnostics.json`에서 실패했다. Green: 통과한다.
- F497-editor: `engines.soksak`은 `^0.0.39`이고, version은 0.0.25이다.
- F494-editor: `engines.soksak`은 `^0.0.38`이고, version은 0.0.24이다.
- F479-editor: release run이 v0.0.23을 게시했고 registry가 이를 올린다.
- F479-editor: `engines.soksak`은 `^0.0.37`이고, version은 0.0.23이다.
- F476-editor: test가 선언된 version을 되풀이하지 않는다.
- F474-editor: release run이 v0.0.22을 게시했고 registry가 이를 올린다.
- F474-editor: `engines.soksak`은 `^0.0.36`이고, version은 0.0.22이다. Red: core version test가 `^0.0.35`에서 실패했다. Green: 통과한다.
- F432-editor: `engines.soksak`은 `^0.0.34`이고, version은 0.0.20이다. Red: core version test가 `^0.0.33`에서 실패했다. Green: 통과한다.
- E45: 측정은 release의 benchmark 단계까지 보류된다.
- F402-editor: `engines.soksak`은 `^0.0.33`이고 version은 0.0.19이다. Red: core version test가 `^0.0.32`에서 실패했다. Green: 통과한다.
- E46: 이 저장소는 records kit 0.0.6을 쓰며, 그 release gate는 `Closed:` 사유가 있는 닫힌 항목을 받아들인다.
- E26-1: version 0.0.18이 수정을 담으므로 hold된 release 항목을 닫았다.
- F389-editor: `engines.soksak`은 `^0.0.32`이고, version은 0.0.18다. Red: core version test가 `^0.0.31`에서 실패했다. Green: 통과한다.
- F387-editor: `engines.soksak`은 `^0.0.31`이고, version은 0.0.17다. Red: core version test가 `^0.0.30`에서 실패했다. Green: 통과한다.
- F379-editor: `engines.soksak`은 `^0.0.30`이고, version은 0.0.16다. Red: core version test가 `^0.0.29`에서 실패했다. Green: 통과한다.
- F355-7-editor: 0.0.11판은 plugin release의 `pnpm pack` 형태를 설치하는 첫 core release인 core `^0.0.26`을 요구한다.
- F355-4-editor: `make pack OUT=<folder>`는 `pnpm pack`으로 release를 쓰고, release.yml은 더 이상 core release를 내려받지 않는다. core 0.0.25는 plugin의 `pnpm pack` 파일을 설치하고 `sok plugin pack`이 없기 때문이다. release는 진단 build만 읽는 `diagnostics.json`과 그 module을 담고, `@soksak/plugin-api`는 core release `v0.0.25`에 pin된다.
## 미배포

- F472-editor: 명령 이름이 하는 일을 말하고, `sok-check commands`가 이를 강제한다.
- F468-editor: 저장소가 `event-sources.json`과 함께 kit의 `soksak-check docs`와 `soksak-check events`를 실행한다.
- F466-editor: 저장소가 local build log와 임시 log의 인용을 보고하는 kit release를 pin한다.
- F467-editor: 저장소가 `@soksak/kit`을 pin한다.
- F463-editor: 저장소가 checks kit과 실행 파일 하나 `soksak-check`를 쓴다.
- F462-editor: `engines.soksak`은 `^0.0.35`이고, version은 0.0.21이다. Red: core version test가 `^0.0.34`에서 실패했다. Green: 통과한다.
- F367-editor: `engines.soksak`은 `^0.0.29`이고, version은 0.0.15다. Red: core version test가 `^0.0.28`에서 실패했다. Green: 통과한다.
- F364-editor: `engines.soksak`은 `^0.0.28`이고, version은 0.0.14다. Red: core version test가 `^0.0.27`에서 실패했다. Green: 통과한다.
- E44: version은 0.0.13이다.
- E43: 줄바꿈이 섞인 파일은 편집할 수 있게 열리고, 읽은 그대로의 줄바꿈으로 저장된다. Red: page가 읽기 전용으로 열고 줄을 line feed로 이었다. Green: 텍스트를 그대로 유지한다.
- F360-editor: `engines.soksak`는 `^0.0.27`이므로 core 0.0.27이 plugin을 설치하며, version은 0.0.12다. Red: `the editor package requires only core 0.0.27`가 `^0.0.26`에서 실패했다. Green: 통과한다.
- F355-3-4-editor: 검사는 core의 plugin API 대신 records kit과 events kit release에서 온다. Manifest, exposure, engines, view page, case 사본 검사와 `CORE_PLUGIN_API_DIR`은 제거했다. Application이 설치할 때 manifest를 검증하고 registry 검사가 노출 이름을 목록에 있는 각 core와 비교하기 때문이다. Red: `the checks come from the kit releases, and no check reads the plugin API of core` test가 실패했다. Green: 통과하고, `make test`와 `make check`가 통과한다.
- F342-editor: view page가 감시 중인 status의 값을 `changed` 호출로 main page에 보낸다. core `createExpose`가 F342-1부터 이를 요구하며, 그 전에는 core window check에서 모든 editor view가 실패했다. exposure model과 복사된 `expose.json`은 `status.next`를 event 형태로 바꿨다. Red: 감시 중인 status view test가 changed 호출 0개를 찾았고 1개를 기대했다. Green: `pnpm test`가 161/161 통과하고, `make check`가 core plugin API 소스에 대해 통과한다. F342-1을 담은 core release가 나올 때까지 미배포다.
- F336-editor: 0.0.10판은 core 0.0.25와 files sidecar 0.0.9가 필요하다.
- F326-editor: version 0.0.9은 core `^0.0.24`를 요구하고 core `v0.0.24`의 plugin API release file과 `sok`를 쓴다.
- F324-editor: version 0.0.8은 core `^0.0.23`을 요구하고, core `v0.0.23`의 plugin API release file을 쓰며, core `v0.0.23` Tauri host application zip 안의 `sok`로 release를 pack한다.
- F272-editor: `main`에 push하면 tag가 없을 때 `soksak-release-gate`로 선언된 version을 core release `v0.0.21`의 `sok`와 함께 release한다. `@soksak/plugin-api`에 대한 의존은 그 release의 pack 파일이다. 어떤 workflow도 core를 checkout하지 않는다.
- F275-editor: `make install`이 고정된 의존성을 설치한다. 시험, 검사, build는 더 이상 설치하지 않는다.
- E42: `@soksak/plugin-api`를 복사한 case와 같은 계약을 공개하는 core commit에 pin한다.
- F274-editor: pre-push hook은 push가 게시하는 commit message만 검사한다. 시험과 검사는 CI가 실행한다.
- E41: page 신원이 UUID인 view-wire contract를 따른다. View-wire replay model은 page 신원을 `window.crypto.randomUUID()`에서 얻고 time origin을 `time_origin`으로 보내며, copied contract는 core와 같다. Red replay는 8개 case 중 8개가 실패했고 Editor test는 155/155, current-SDK 검사는 통과한다.

- E40: `@soksak/plugin-api`를 API 0.0.21의 public core commit에 고정하고 pnpm으로 lockfile을 갱신한다. 두 copied view contract와 선언된 page clock에 맞춰 view-wire replay model을 정렬한다. Current-SDK 검사는 10개 contract copy와 SDK 검사를 통과하고, bridge 및 wire model은 17/17과 9/9, Editor view owner는 16/16 통과한다. Engines range, plugin version과 public release는 유지한다.

- E39: Editor view의 event record를 SDK bridge logger와 error reporter로 전달한다. 단일 record `runtime.log` 직접 sender와 중복 refusal handler를 제거한다. Consumer test-bridge Red는 view context가 bridge logger 대신 `undefined`를 제공함을 보였다. Refused-record error routing을 포함한 view owner 16/16과 86개 파일 record check가 통과한다.

- E38: Specification의 checklist ID를 제거하고 implementation/validation/release status field를 추가하며, 영어와 한국어 changelog의 identifier와 code span을 맞춰 Editor 문서 contract를 복구한다. 과거 model skip과 완료된 F252 후속 항목의 사실을 보존한다.

- E37: diagnostic CSS paint와 같은 RGB 정의에서 성공한 content-trace START 응답의 markerColor를 제공한다. Read, stop과 cleanup 동작은 유지한다. Field 누락 owner Red가 Green 1/1로 바뀌며 current-SDK 검사와 diagnostic packaging이 통과한다. Captured-pixel acceptance는 core F239-233에 남는다.

- E36: 성공한 content-trace 시작에서 editor document의 performance clock anchor를 반환한다. 추적한 content-frame owner는 시작 응답에 anchor가 없을 때 실패하고, document time origin·현재 view time·고정 1 ms 해상도 상한을 넣은 뒤 통과한다. 진단 declaration owner와 current plugin API 검사도 통과하며 application 측정은 별도다.

- E35: 현재 공유 view-frame event contract를 소비한다. 첫·최신
  ResizeObserver 시각, 양수 resize count, count 1의 동일 시각, 최신 resize
  이후인 frame 시각을 요구한다. Red: 현재 SDK payload가 예상하지 않은
  field로 거부됐고 adapter도 count 1의 시각 불일치를 받았다. Green: 현재
  field 전달과 잘못된 시각·count·field를 검사하는 Editor content-frame
  owner 1/1 및 current-core `make check`의 catalog·package 검사가 통과한다.

- E34: 진단 전용 hidden-memory view 시작을 추가한다. Red: 추적 editor test에서 hidden-memory 인자가 일반 편집기 UI와 files sidecar를 초기화하고, diagnostics가 없는 경우에도 거부되지 않았다. Green: 숨김 시작은 전달된 문서로 유지 중인 CodeMirror view 하나를 만들고, `editor.memory.hidden`으로 준비 상태와 history를 제공하며 명령 또는 dispose 때 제거한다. Editor owner test 51/51, diagnostics test 6/6, content-frame 회귀 test와 current-core SDK 검사가 통과한다. 일반 editor 시작은 바뀌지 않는다.

- E33: `CORE_PLUGIN_API_DIR`를 각 SDK validator CLI에 적용한다. Red: tracked dry-run test에서 override를 지정해도 설치된 engines CLI가 선택됐다. Green: override가 있으면 선언한 API directory의 public checker 파일을 실행하고 없으면 설치된 CLI binary를 기본으로 유지한다. Makefile owner test 6/6 통과한다. 개발 도구 선택만 바꾸며 SDK pin, engines range 또는 public release gate를 바꾸지 않는다.

- E32: Editor view frame event schema에 runtime이 추가하는 `surface` field를 선언한다. Red: 실제 context-scoped frame payload가 추가 속성으로 거절됐고, catalog test도 유효한 JSON Schema type `integer`를 거절했다. Green: Ajv 2020이 실제 payload를 허용하고 예상하지 않은 field는 거절하며 catalog test가 `integer`를 허용한다. 집중 frame test 1/1, 관련 editor, diagnostic, event test 58/58 통과한다.

- E31: 공유 core observer를 사용하는 `editor.diagnostics.content-trace`를 추가한다. Red: owning diagnostics test에서 명시적인 content-frame measurement lifecycle이 없었다. Green: editor command test가 공유 observer 입력, runtime trace 전달, 현재 크기, history count, 중복 start 거부와 `--card` 정확한 복원을 검증하며 editor, diagnostics, view test가 통과한다. Palette는 고정된 측정 준비이며 source record는 해당 fixture의 ResizeObserver 다음 animation frame cadence를 측정한다. 실제 paint나 일반 theme의 latency를 입증하지 않는다.

- E30: hidden CodeMirror fixture lifecycle을 진단 전용 module로 옮기고 일반 editor와 같은 state factory를 전달한다. Red: owning diagnostics test가 hidden editor lifecycle export 부재를 확인했다. Green: diagnostics module, editor 통합과 release staging test가 통과하며 editor module에는 hidden view 생성이나 정리 코드가 없다. Diagnostic result는 editor view의 실제 window history length도 제공한다. 일반 package에는 `diagnostics.json`과 해당 module을 넣지 않는다. 물리 footprint 측정과 threshold acceptance는 core 소유다.

- F239-77-editor: 일치하는 설치 diagnostic cohort로 로컬 schema-3 catalog acceptance를 완료한다. 현재 SDK가 source 9개와 pending rule 0개, event 17개를 검사하며 양쪽 host 설치본의 catalog가 source와 정확히 일치하고 application log audit을 통과한다. Public publication은 별도다.

- F239-77-editor: Editor event catalog를 event name, level과 required/optional field 의미를 바꾸지 않고 schema 3 JSON Schema로 변환한다. Red: 현재 core의 event checker가 schema 2 catalog를 거부하고 compact field 이름을 schema keyword로 처리했다. Green: 현재 core `events-check`가 선언 17개와 source emit을 모두 받는다. 당시 package test는 `view.bridge.runtime-log-without-level-query` 사례 하나가 미포괄 상태로 skip되어 142개 통과했다. F252-contract-editor에 기록된 model 공백은 연결된 F252-contract-editor-1 후속 항목에서 plain `runtime.log` 재생을 추가해 해결했다. 현재 core source에 대한 manifest, exposure, engines, events, records 및 contract-copy 검사가 통과한다. Runtime acceptance는 별도다.

- F252-contract-editor-1: view bridge model이 `view.bridge.runtime-log-without-level-query`를 재생한다. Red: 제외를 해제한 뒤 model에 `log` 단계가 없어 사례가 실패했다. Green: `node --test test/model-view-bridge.test.mjs`가 skip 없이 18/18 통과하며 runtime 동작은 바뀌지 않았다.

- E29: Editor `0.0.7`은 공개 core `v0.0.20`이 `surface.module` 없는 view composition을 거부하므로 `engines.soksak` `^0.0.21`을 선언한다. Red: `test/core-version.test.mjs`가 `">=0.0.18" !== "^0.0.21"`로 실패했다. Green: 같은 test가 1/1 통과하고 candidate manifest와 copied contract 검사, candidate engines 및 events 검사가 통과한다. `make check`는 pinned SDK engines 검사에서 중단되며 pin이 `v0.0.20`이기 때문이다. 일치하는 core release가 게시될 때까지 package release를 gate에 둔다. SDK pin, plugin version, archive, registry는 바꾸지 않았다.

- E27-1: package metadata와 중복되는 package version assertion을 제거하고, manifest test는 선언한 files sidecar 범위를 검증한다.

- E27: 설치된 plugin record와 shared contribution module을 `soksak://core`에서 load한다. Red: owning view test가 `sok://core/installed-plugins.json`을 기록해 canonical URL assertion에서 실패했다. Green: 같은 test가 통과한다. bridge model은 canonical URL에서도 view wire를 설치하며, 현재 source, test, fixture URL은 canonical scheme을 사용한다. `make test`는 명시된 skip 1개를 제외한 141개 test가 통과하고, `CORE_PLUGIN_API_DIR=<core>/packages/plugin-api make check`도 통과한다. Package 0.0.6을 로컬 pack했으며 공개하지 않았다.
- E28: 허용되지 않은 전역 installed-plugin record fetch 대신 선언된 view bridge로 editor extension point를 조회한다. Red: owning view test가 `extension`, `formatter` bridge call을 관측하지 못해 실패했다. Green: 같은 test가 두 call과 전역 fetch 부재를 확인하며 `make test`, `CORE_PLUGIN_API_DIR=<core>/packages/plugin-api make check`가 통과한다. Package 0.0.7은 로컬 pack 상태이며 공개하지 않았다.

- E26: 필수 process display identity를 선언하는 files sidecar 0.0.8 이상을 요구하고 plugin version을 0.0.5로 올린다. Red: owning manifest test가 기존 `>=0.0.5` 범위에서 실패했다. Green: 새 dependency 범위와 version으로 통과한다.

- F238-c-28: view 페이지는 doctype으로 시작하고 import map을 갖지 않는다. host가 doctype 뒤에 이를 넣는다. `scripts/check-plugin.mjs`의 page 검사는 더 이상 map 복사본을 비교하지 않는다(core F212.12-1-10-6). Red: CORE_PLUGIN_API_DIR로 `make check`가 `view page has an import map`으로 실패했다. Green: `make test`가 141개 중 140개 통과와 1개 생략으로 통과하고, CORE_PLUGIN_API_DIR로 `make check`가 0으로 끝난다.
- F238-c-27: 계약 사본 `test/fixtures/contract/contributions.json`은 core main을 따른다. 사본은 probe를 `hybrid` composition과 `module`로 담고 있었고, core main은 일곱 case를 `page: ui/page.html`을 가진 `view` composition으로 게시한다. Red: CORE_PLUGIN_API_DIR로 `make check`가 계약 사본 검사에서 실패하며, 사본이 게시된 `contract/contributions.json`과 다르다고 보고했다. Green: 사본이 core main 파일과 같고, contributions model replay가 model 변경 없이 9개 중 9개를 통과하며, CORE_PLUGIN_API_DIR로 `make check`가 0으로 끝난다.
- F212.12-1-10-2: view 페이지 map이 core view import map의 screen-hash 항목을 가진다. `checkViewPage`가 이 항목을 요구한다. 시험은 다섯 항목을 단언한다. Red: `the view page carries the import map of the view and the page script` 시험이 `actual: 4, expected: 5`로 실패했고, CORE_PLUGIN_API_DIR 검사가 같은 누락 항목으로 실패했다. Green: `make test`가 141개 중 140개 통과와 1개 생략으로 통과하고, `make check`의 view page 검사가 통과한다. `make check`의 다음 검사는 fixture `test/fixtures/contract/contributions.json`이 core의 게시된 contract와 달라 실패하며, 이는 이 변경 밖이다.
- F238-c-25: pre-push 훅이 `make push-check`를 실행한다. 이것은 ci workflow와 같이 `make test`, `make check`, push 범위의 commit message 검사를 실행한다. Red: push-check header test와 pre-push 훅 test가 실패했고, `.githooks/pre-push`는 없었다. Green: `test/makefile.test.mjs`가 4개 중 4개를 통과한다. `make check`는 고정 SDK에서 실패하며 이것은 F238-c-26이 기록한다.
- F252-contract-editor: 복사한 계약 파일을 core origin/main에 맞췄다(`create-binder.json`, `expose.json`, `view-commands.json`이 바뀌었다). replay model은 새 함수 매개변수 bind와 command cids를 포괄하며, 노출 replay에 `inspect` 단계가 추가되었다.
- F252-editor: 읽기 전용 파일의 저장 거부와 연결된 서식 도구가 없는 서식 실행 거부는 텍스트를 tab 오류로 표시하고 호출자에게 던진다. 잘못된 정규식은 찾기 막대에 메시지를 표시하고 `plugin.editor.find.invalid`로 기록한다. tab이 끝나거나 대체된 뒤의 Markdown 이미지 실패는 `plugin.editor.markdown.image`로 기록한다. 메시지가 없는 던져진 값은 텍스트로 표시한다. 거부된 `runtime.log` 기록은 `runtime.error {where: "log"}`로 표시하고 콘솔에도 남긴다.
- F238-b-10-2: `test/test-script.test.mjs`는 test 명령이 `test/` 아래의 모든 test 파일을 선택함을 고정하므로, 이후의 test 하위 디렉터리가 빠질 수 없다. `make test`는 130개를 실행한다(이전 129개).
- F238-b-10-1: core view bridge 계약 사본을 현재 core 사례 집합으로 새로 고쳤다. `view.bridge.runtime-log-without-level-query`가 `view.bridge.runtime-log-level-gate`를 대신하며, view는 level 질의를 부르지 않는다. 이 저장소에서는 model test(`test/model-view-bridge.test.mjs`)가 새 id로 사례를 미포괄 목록에 적고, `test/models/view-bridge.mjs`의 주석이 이를 가리킨다.
- E12.1: project-relative Markdown image를 위해 files sidecar 0.0.5 이상을 요구하고, `readBytes`로 크기 제한된 MIME Blob URL을 만들며 view lifecycle에 맞춰 revoke한다.
- E12.2: 큰 문서의 Markdown test가 macrotask 한 번 대신 제한된 turn 수 안에서 갱신된 제목 decoration을 기다린다. 이 대기는 간헐적으로 실패했다.
- E12: Markdown 파일의 제목, 강조, 링크, 목록, code, 안전한 scheme의 그림을 CodeMirror decoration으로 그 자리에서 렌더링한다. `editor.markdown.toggle`은 문서를 바꾸지 않고 보기를 전환한다.
- E24.7: view page의 오류와 그 call의 손실은 어떤 surface도 서빙하지 않는 host call 대신 `runtime.log`를 통해 error 이벤트 `plugin.editor.page.error`로 저장된다.
- E24.4: view page는 core가 자기 surface로 전달하는 exposure 요청(`status.get`, `status.watch`, `command.run` 등)에 자신의 값으로 `exposureReply`를 통해 답한다.
- E24.3: view page는 host가 주입하는 시작 값 `window.sokSurface`에서 exposure의 선언을 얻고, 그것이 없는 시작 값을 거부한다.
- E24.6, E24.2: `@soksak/plugin-api`는 view 장치를 가진 core main에서 온다. core는 view의 탭 보고와 이벤트 로그를 page가 보내는 형태로 서빙하고, level gate는 main page에서 전달 시점에 적용된다.
- E24.5: 의존성의 record 검사가 census 제외를 적용한다(core F224). lockfile이 `@soksak/plugin-api`를 그것을 실은 branch commit에 고정하고, `make test`가 vendor 파일이 커밋된 채 온전히 통과한다.
- E24: 표면이 view로 옮겨진다. `plugin.json`은 composition `{kind: "view", page: "ui/index.html"}`을 선언하고, view page는 `@soksak/plugin-api/view`의 view bridge 위에서 자신의 surface 문맥을 만들며, `ui/editor.js`는 동작을 유지한다. `@soksak/plugin-api`는 core branch `feat/view-kind-F212.7`에서 오고, release는 core release를 따른다. view의 탭 보고, 이벤트 로그, 시작 값과 status 경로는 core의 경로를 기다린다(E24.2~E24.4).
- E23: 새 커밋의 작성자는 `min-0-max <max@blue.tools>`다. `.mailmap`이 이전 이름 `min-median-max`를 잇고, 게시된 커밋은 다시 쓰지 않는다.

## 0.0.4 (2026-10-19)

- E22: 메모리 절약 선언(E21)을 담은 version 0.0.4를 release한다. tag `v0.0.4`가 core v0.0.18의 `sok`로 만든 `editor-0.0.4.tgz`를 게시한다.
- E21: 표면이 `surface.unload` `{format: 1, maxBytes: 8192}`를 선언하고, `{path, selection, scroll}`을 core 탭 상태로 쓰며, mount에서 파일, cursor, scroll 위치를 restore하고, formatter가 실행되는 동안 `keep("busy")`를 잡는다. `@soksak/plugin-api`와 `CORE_RELEASE`는 core 0.0.18에서 오고 `engines.soksak`이 이를 요구한다. Red: 탭 상태 case(`actual: undefined`), 거부 case, formatter case; Green: `make test` 35 of 35 통과.

## 0.0.3 (2026-10-14)

- E18: 이벤트 계약(E15)과 빈 문서(E16)를 담은 version 0.0.3을 release한다. tag `v0.0.3`가 `editor-0.0.3.tgz`를 게시한다.
- E20: `@soksak/plugin-api`를 core release 0.0.12에서 받고, `engines.soksak`은 `>=0.0.12`이며, release workflow가 `CORE_RELEASE: v0.0.12`에서 `sok`를 build한다.
- E19: `make hooks`가 `.githooks`를 hook 폴더로 정해, commit message의 형식이나 용어 규칙, record 규칙을 어긴 commit이 만들어질 때 거부된다.
- E16.1: `params.path` 없는 tab은 빈 문서를 열고, 그 첫 저장은 `core.file.place`로 파일을 물은 뒤 그 파일을 쓰고 감시한다.
- E17: `make test`가 record 검사 `soksak-records`를 실행하고, CI가 push된 각 commit message의 형식을 `soksak-commits`로 검사한다.
- E15.4: `@soksak/plugin-api`를 core release 0.0.11에서 받고, `engines.soksak`은 `>=0.0.11`이며, `plugin.json`이 event 카탈로그 `events.json`을 가리킨다.
- E15.6, E15.5: plugin event는 level이 저장될 때만 비싼 field를 만들고, plugin에는 `cids`를 가진 입력이 없다.
- E15: 전달자 `ui/events.js`가 넘기는 event 이름에 `events: forwarded`를 표시하므로, core의 catalog 검사가 `emitEvent` 호출에서 이름을 읽는다.
- E15: plugin이 event 카탈로그 `events.json`을 선언하고, 열기, 읽기, 저장, watch, 디스크 판단, 서식, 실패한 기여, 닫기, files sidecar에 대한 모든 요청, 모든 명령의 결과를 `context.runtime.log`로 event에 남긴다. `make test`가 `soksak-events`를 실행한다. 테스트: `test/events.test.mjs`(3)와 `test/editor.test.mjs`의 event case 9개이며 `pnpm test`가 26개 case를 통과한다. `plugin.json`의 member `events`와 `pnpm exec`를 통한 검사 실행은 E15.4의 core release를 기다린다.
- E13: 문서와 주석이 plugin, sidecar, release를 그 말로 부른다.
- F238-c-13: test는 `scripts/build-test.mjs`가 `ui/`에서 만드는 test tree에서 실행된다. UI의 SDK import는 test model(`test/models/`)로, shared module은 vendor bundle로 해석되며, test source는 SDK 패키지 이름을 담지 않는다. `test/fixtures/contract/`의 복사된 contract case를 각 model에 대해 재생한다. Green: test 96개가 통과하고 2개를 건너뛴다.
- F238-c-15: resolver hook `test/shared-modules.mjs`와 그 `--import`를 지운다. build tree가 shared module을 해석한다.
- F238-c-16: test는 shared CodeMirror module을 package specifier가 아니라 `build/test/shared/`에서 import한다.
- F238-c-17: view host는 view wire model을 설치하며 SDK 파일을 읽지 않는다.
- F238-c-23: `make test`는 plugin test만 실행한다. `make check`는 `scripts/check-plugin.mjs`(manifest, view page, 복사된 contract case, test SDK table)와 SDK tool `soksak-exposure`, `soksak-engines`, `soksak-events`, `soksak-records`를 실행한다. `make check`는 아직 green이 아니다. 설치된 release가 `contract/`를 게시하지 않으며, `resolveContributions` gap(F238-c-13.1)이 남아 있다.
- F238-c-13.4: view page는 각 sidecar 호출에 선언된 sidecar(`@soksak/sidecar-files`, `plugin.json`의 의존성 하나)를 이름으로 쓰고, view bridge model은 sidecar 이름 없는 `runtime.sidecar()` 호출을 거부한다.
- F238-c-6: `@soksak/plugin-api`를 core `main` 대신 core release tag `v0.0.20`에 고정한다. `make test`는 통과한다. `make check`는 core release가 `view.js`와 `contract/`를 게시할 때까지 이 tag에 대해 실패한다.
- F238-c-24: `ci.yml`은 `make test` 다음에 `make check`를 실행하고, `release.yml`은 pack 전에 `make test`와 `make check`를 실행한다.
- F238-c-13.1, F238-c-13.2, F238-c-13.3: model은 공개된 contributions, binder keydown, view event case를 재생한다. bridge는 구독 전에 도착한 event를 버리며, page는 초기 theme을 `window.sokTheme`에서 읽는다. `CORE_PLUGIN_API_DIR`을 core main으로 지정하면 `make check`가 통과한다.
- F238-c-23.1: `scripts/check-plugin.mjs`는 `CORE_PLUGIN_API_DIR`에서 SDK를 읽는다.
- F238-c-13.5: view page의 exposure port에는 unregister가 없다. view channel이 registration의 제거를 게시하지 않기 때문이다. dispose는 로컬 listener, binding, 선언만 끝내며, model은 복사한 dispose case를 재생한다.
- F238-c-13.6: page의 call은 core calls.json의 10000ms 제한과 late-reply 보고를 지킨다. model은 case 4개를 manual clock에서 재생한다.
- E14: view page는 view에 input chain이 없으므로 sidecar send마다 명시적인 빈 correlation identifier 목록을 보낸다. `open`, `save`, `watch.start`, `watch.change` trace 이벤트는 이미 선언되고 테스트되어 있었다.
