import type { Adaptive } from '@/components/types/Adaptive';
import type { AlignContent } from '@/components/types/AlignContent';
import type { AlignItems } from '@/components/types/AlignItems';
import type { BorderWidth } from '@/components/types/BorderWidth';
import type { Color } from '@/components/types/Color';
import type { Display } from '@/components/types/Display';
import type { FlexDirection } from '@/components/types/FlexDirection';
import type { FlexWrap } from '@/components/types/FlexWrap';
import type { FocusRingOffset } from '@/components/types/FocusRingOffset';
import type { FocusRingSize } from '@/components/types/FocusRingSize';
import type { FontAlignment } from '@/components/types/FontAlignment';
import type { FontFamily } from '@/components/types/FontFamily';
import type { FontSize } from '@/components/types/FontSize';
import type { FontStyle } from '@/components/types/FontStyle';
import type { FontTransform } from '@/components/types/FontTransform';
import type { FontWeight } from '@/components/types/FontWeight';
import type { Height } from '@/components/types/Height';
import type { IconType } from '@/components/types/IconType';
import type { Justify } from '@/components/types/Justify';
import type { LetterSpacing } from '@/components/types/LetterSpacing';
import type { LineHeight } from '@/components/types/LineHeight';
import type { Opacity } from '@/components/types/Opacity';
import type { Padding } from '@/components/types/Padding';
import type { PaddingSize } from '@/components/types/PaddingSize';
import type { Radius } from '@/components/types/Radius';
import type { Shadow } from '@/components/types/Shadow';
import type { SidebarCollapsible } from '@/components/types/SidebarCollapsible';
import type { SidebarSide } from '@/components/types/SidebarSide';
import type { SidebarVariant } from '@/components/types/SidebarVariant';
import type { Size } from '@/components/types/Size';
import type { TextElement } from '@/components/types/TextElement';
import type { Width } from '@/components/types/Width';
import type { BadgeVariant } from '@/components/ui/Badge/types/BadgeVariant';
import type { ButtonSize } from '@/components/ui/Button/types/ButtonSize';
import type { ButtonType } from '@/components/ui/Button/types/ButtonType';
import type { ButtonVariant } from '@/components/ui/Button/types/ButtonVariant';
import type { ImageAspectRatio } from '@/components/ui/Image/types/ImageAspectRatio';
import type { ImageObjectFit } from '@/components/ui/Image/types/ImageObjectFit';
import type { LinkVariant } from '@/components/ui/Link/types/LinkVariant';
import type { Target } from '@/components/ui/Link/types/Target';
import type { SwitcherSize } from '@/components/ui/Switcher/types/SwitcherSize';
import type { ToasterPosition } from '@/components/ui/Toaster/types/ToasterPosition';

export type ComponentsConfig = {
    accordion: {
        icon: IconType;
    };
    alert: {
        titleFontSize: Adaptive<FontSize>;
        messageFontSize: Adaptive<FontSize>;
        borderRadius: Adaptive<Radius>;
        shadow: Shadow;
        contentLayout: Adaptive<Justify>;
        tipsFontSize: Adaptive<FontSize>;
        tipsFontColor: Adaptive<Color>;
        tipsFontWeight: Adaptive<FontWeight>;
    };
    breadcrumb: {
        separatorColor: Adaptive<Color>;
    };
    badge: {
        variant: BadgeVariant;
        backgroundColor: Adaptive<Color>;
        opacity: Adaptive<Opacity>;
        fontSize: Adaptive<FontSize>;
        fontWeight: Adaptive<FontWeight>;
        fontColor: Adaptive<Color>;
        radius: Adaptive<Radius>;
        hPadding: Adaptive<Padding>;
        vPadding: Adaptive<Padding>;
        shadow: Adaptive<Shadow>;
        prefixIconColor: Adaptive<Color>;
        suffixIconColor: Adaptive<Color>;
    };
    link: {
        target: Target;
        variant: LinkVariant;
        backgroundColor: Adaptive<Color>;
        hoverBackgroundColor: Adaptive<Color>;
        fontSize: Adaptive<FontSize>;
        fontWeight: Adaptive<FontWeight>;
        fontColor: Adaptive<Color>;
        hoverFontColor: Adaptive<Color>;
        hPadding: Adaptive<Padding>;
        vPadding: Adaptive<Padding>;
        opacity: Adaptive<Opacity>;
        hoverOpacity: Adaptive<Opacity>;
        shadow: Adaptive<Shadow>;
        radius: Adaptive<Radius>;
        prefixIconColor: Adaptive<Color>;
        suffixIconColor: Adaptive<Color>;
    };
    button: {
        type: ButtonType;
        variant: ButtonVariant;
        size: ButtonSize;
        prefixIconColor: Adaptive<Color>;
        suffixIconColor: Adaptive<Color>;
    };
    text: {
        size: Adaptive<FontSize>;
        weight: Adaptive<FontWeight>;
        color: Adaptive<Color>;
        alignment: Adaptive<FontAlignment>;
        width: Adaptive<Width>;
        element: TextElement;
        family: Adaptive<FontFamily>;
        style: Adaptive<FontStyle>;
        letterSpacing: Adaptive<LetterSpacing>;
        lineHeight: Adaptive<LineHeight>;
        transform: Adaptive<FontTransform>;
    };

    image: {
        width: number;
        height: number;
        objectFit: Adaptive<ImageObjectFit>;
        aspectRatio: Adaptive<ImageAspectRatio>;
        radius: Adaptive<Radius>;
        shadow: Adaptive<Shadow>;
        opacity: Adaptive<Opacity>;
        lazy: boolean;
    };
    icon: {
        color: Adaptive<Color>;
        size: Adaptive<Size>;
    };
    iconBox: {
        backgroundColor: Adaptive<Color>;
        boxSize: Adaptive<Size>;
        iconSize: Adaptive<Size>;
        radius: Adaptive<Radius>;
        iconColor: Adaptive<Color>;
        shadow: Adaptive<Shadow>;
        borderWidth: Adaptive<BorderWidth>;
        borderColor: Adaptive<Color>;
        fontSize: Adaptive<FontSize>;       
        fontWeight: Adaptive<FontWeight>;
        fontColor: Adaptive<Color>;
        gap: Adaptive<number>;
        justify: Adaptive<Justify>;
        alignItems: Adaptive<AlignItems>;
        padding: Adaptive<Padding>;
    };
    infoBox: {
        fontSize: Adaptive<FontSize>;
        iconSize: Adaptive<Size>;
        titleSize: Adaptive<FontSize>;
        titleWeight: Adaptive<FontWeight>;
        titleColor: Adaptive<Color>;
        padding: Adaptive<PaddingSize>;
        infoSize: Adaptive<FontSize>;
        infoWeight: Adaptive<FontWeight>;
        infoColor: Adaptive<Color>;
    };
    stack: {
        direction: Adaptive<FlexDirection>;
        wrap: Adaptive<FlexWrap>;
        justify: Adaptive<Justify>;
        alignItems: Adaptive<AlignItems>;
        alignContent: Adaptive<AlignContent>;
        width: Adaptive<Width>;
    };
    hStack: {
        justify: Adaptive<Justify>;
        alignItems: Adaptive<AlignItems>;
        alignContent: Adaptive<AlignContent>;
        width: Adaptive<Width>;
    };
    vStack: {
        justify: Adaptive<Justify>;
        alignItems: Adaptive<AlignItems>;
        alignContent: Adaptive<AlignContent>;
        width: Adaptive<Width>;
    };
    view: {
        backgroundColor: Adaptive<Color>;
        padding: Adaptive<Padding>;
        borderRadius: Adaptive<Radius>;
        width: Adaptive<Width>;
        height: Adaptive<Height>;
        display: Adaptive<Display>;
    };
    toaster: {
        richColors: boolean;
        position: ToasterPosition;
        closeButton: boolean;
    };
    radioGroup: {
        fontSize: Adaptive<FontSize>;
        fontWeight: Adaptive<FontWeight>;
        fontColor: Adaptive<Color>;
        itemsGap: Adaptive<number>;
        itemsHGap: Adaptive<number>;
        itemsVGap: Adaptive<number>;
        direction: Adaptive<FlexDirection>;
        item: {
            backgroundColor: Adaptive<Color>;
            focusRingOffset: Adaptive<FocusRingOffset>;
            focusRingSize: Adaptive<FocusRingSize>;
            focusRingColor: Adaptive<Color>;
            shadow: Adaptive<Shadow>;
            indicatorColor: Adaptive<Color>;
        };
    };
    switcher: {
        backgroundColor: Adaptive<Color>;
        checkedBackgroundColor: Adaptive<Color>;
        switcherSize: Adaptive<SwitcherSize>;
    };
    stepper: {
        item: {
            width: Adaptive<Width>;
            height: Adaptive<Height>;
            completedStepBackground: Adaptive<Color>;
            completedStepFontColor: Adaptive<Color>;
            currentStepBackground: Adaptive<Color>;
            currentStepFontColor: Adaptive<Color>;
            pendingStepBackground: Adaptive<Color>;
            pendingStepFontColor: Adaptive<Color>;
            iconSize: Adaptive<Size>;
            borderRadius: Adaptive<Radius>;
            itemBorderColor: Adaptive<Color>;
            itemBorderWidth: Adaptive<BorderWidth>;
            shadow: Adaptive<Shadow>;
            isCanceled: boolean;
        };
        info: {
            titleColor: Adaptive<Color>;
            titleSize: Adaptive<FontSize>;
            titleWeight: Adaptive<FontWeight>;
            subtitleColor: Adaptive<Color>;
            subtitleSize: Adaptive<FontSize>;
            subtitleWeight: Adaptive<FontWeight>;
        };
        line: {
            solidLineBorderColor: Adaptive<Color>;
            dashedLineBorderColor: Adaptive<Color>;
        };
    };
    card: {
        borderRadius: Adaptive<Radius>;
        borderWidth: Adaptive<BorderWidth>;
        shadow: Adaptive<Shadow>;
        hPadding: Adaptive<PaddingSize>;
        vPadding: Adaptive<PaddingSize>;
        gap: Adaptive<number>;
        header: {
            gap: Adaptive<number>;
        };
        title: {
            fontColor: Adaptive<Color>;
            fontSize: Adaptive<FontSize>;
            fontWeight: Adaptive<FontWeight>;
        };
        description: {
            fontColor: Adaptive<Color>;
            fontSize: Adaptive<FontSize>;
            fontWeight: Adaptive<FontWeight>;
        };
    };
    dialog: {
        close: {
            icon: IconType;
            iconSize: Adaptive<Size>;
            iconColor: Adaptive<Color>;
        };
        title: {
            prefixIconSize: Adaptive<Size>;
            prefixIconColor: Adaptive<Color>;
            textSize: Adaptive<FontSize>;
            textColor: Adaptive<Color>;
            textWeight: Adaptive<FontWeight>;
        };
        description: {
            textSize: Adaptive<FontSize>;
            textColor: Adaptive<Color>;
            textWeight: Adaptive<FontWeight>;
        };
    };
    popover: {
        align: 'center' | 'start' | 'end';
        sideOffset: number;
        titlePrefixIconSize: Adaptive<Size>;
        titlePrefixIconColor: Adaptive<Color>;
        titleTextSize: Adaptive<FontSize>;
        titleTextColor: Adaptive<Color>;
        titleTextWeight: Adaptive<FontWeight>;
        hasArrow: boolean;
        openOnHoverDelay: number;
    };
    menu: {
        hasArrow: boolean;
        icon: IconType;
        variant: ButtonVariant;
        color: Adaptive<Color>;
        menuColor: Adaptive<Color>;
        size: Adaptive<Size>;
        iconSize: Adaptive<Size>;
        horizontalPadding: Adaptive<Padding>;
        verticalPadding: Adaptive<Padding>;
        radius: Adaptive<Radius>;
        outerRadius: Adaptive<Radius>;
        innerRadius: Adaptive<Radius>;
        hasBorder: boolean;
        menuOffset: number;
        separator: {
            color: Adaptive<Color>;
        };
    };
    tabs: {
        root: {
            orientation: 'horizontal' | 'vertical';
            gap: Adaptive<number>;
        };
        list: {
            backgroundColor: Adaptive<Color>;
            alignItems: Adaptive<AlignItems>;
            justifyContent: Adaptive<Justify>;
            radius: Adaptive<Radius>;
            textColor: Adaptive<Color>;
        };
        trigger: {
            backgroundColor: Adaptive<Color>;
            textColor: Adaptive<Color>;
            activeTextColor: Adaptive<Color>;
            radius: Adaptive<Radius>;
            activeBackgroundColor: Adaptive<Color>;
            borderWidth: Adaptive<BorderWidth>;
            activeBorderWidth: Adaptive<BorderWidth>;
        };
    };
    avatar: {
        radius: Adaptive<Radius>;
        shadow: Adaptive<Shadow>;
    };
    sidebar: {
        side: Adaptive<SidebarSide>;
        variant: Adaptive<SidebarVariant>;
        collapsible: Adaptive<SidebarCollapsible>;
    };
    breakpoints: {
        mobile: number;
    };
    calendar: {
        showOutsideDays: boolean;
        captionLayout: 'label' | 'dropdown' | 'dropdown-months' | 'dropdown-years';
        buttonVariant: ButtonVariant;
    };
    slider: {
        min: number;
        max: number;
    };
    spinner: {
        size: Adaptive<Size>;
        color: Adaptive<Color>;
    };
};
