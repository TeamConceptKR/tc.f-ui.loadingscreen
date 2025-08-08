// 선택적: 로딩 화면에서 BDUK UI 컴포넌트 미리보기/프리로드
// FiveM loadscreen sandbox 안에서도 같은 origin (cfx-nui-) 이므로 직접 모듈 import는 제한될 수 있어
// iframe 방식이나 사전 번들 필요. 여기서는 안전하게 NUI 메시지 프로토콜만 예시.

(function(){
    // 예: 특정 조건에서 인터페이스 빌더 알림 스타일 mimic
    const demo = {
        func: 'notify',
        payload: {
            type: 'info',
            header: 'Interface 준비중',
            message: 'UI 시스템 초기화 중입니다...'
        }
    };
    // 빌더 리소스의 UI는 별도 페이지이므로 loadscreen 단계에서는 직접 메시지 전달 불가.
    // 필요 시 추후 iframe 삽입 또는 BDUK 정적 asset 일부를 copy하여 로딩 디자인 통일.
    // 여기서는 구조 확장을 위한 placeholder만 둡니다.
})();
