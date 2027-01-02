# 세 선수 운동 분석

씨범, 샘 슐렉, 데이비드 레이드의 운동 자세를 휴대폰으로 보는 참고서예요.
영상은 유튜브 공식 플레이어로만 재생하고, 이 저장소에는 영상 파일이 없어요.

- `index.html`: 화면과 설명 전부
- `body3d.js`, `moves3d.js`: 돌려 보는 3D 몸과 동작
- `bodydata.js`: 3D 몸 모양. `tools/bake.html`로 만든 파일이에요

## 3D 몸 출처

human-muscle-rig © 2026 Robin Neubauer, licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Adapted from BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International (https://dbarchive.biosciencedbc.jp/en/bodyparts3d/).

바꾼 점: 자세와 비율을 맞추고, 근육을 키우고, 손과 발을 새로 만들고, 보이지 않는 면을 지웠어요.

다시 만들려면 [human-muscle-rig 1.2.0](https://github.com/robin38n/human-muscle-rig/releases/tag/v1.2.0) 남자 파일의 `human-muscle-rig.glb`와 `human-muscle-rig.json`을 `rig/`에 넣고, `tools/bake.html`을 로컬 서버로 연 뒤 `go({cull:1})`을 실행해요. 결과는 `localhost:8766/bodydata.js`로 보내져요.
