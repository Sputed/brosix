const HOME_URL: &str = "https://sputed.github.io/brosix/";
const TIM_URL: &str = "https://sputed.github.io/brosix/#tim";

fn is_allowed_destination(url: &str) -> bool {
    matches!(url, HOME_URL | TIM_URL)
}

fn initial_url(argument: Option<&str>) -> Result<&'static str, String> {
    match argument {
        None | Some("--home") => Ok(HOME_URL),
        Some("--tim") => Ok(TIM_URL),
        Some(argument) => Err(format!(
            "Unknown argument: {argument}\nUsage: brosix [--home | --tim]"
        )),
    }
}

#[cfg(not(target_os = "linux"))]
fn browser_toolbar_script() -> &'static str {
    r#"
(() => {
  const home = "https://sputed.github.io/brosix/";
  const tim = "https://sputed.github.io/brosix/#tim";
  const buildToolbar = () => {
    if (document.getElementById("brosix-rust-browser-toolbar")) return;
    const toolbar = document.createElement("nav");
    toolbar.id = "brosix-rust-browser-toolbar";
    toolbar.setAttribute("aria-label", "Brosix browser navigation");
    toolbar.style.cssText = "position:fixed;z-index:2147483647;top:10px;right:12px;display:flex;gap:6px;padding:6px;border:1px solid #ffffff30;border-radius:12px;background:#0b0f17eF;box-shadow:0 4px 18px #0008;font:600 13px system-ui,sans-serif";
    for (const [label, destination] of [["Brosix", home], ["Tim Streams", tim]]) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.style.cssText = "padding:7px 11px;border:1px solid #ffffff25;border-radius:8px;background:#192235;color:#f8fafc;font:inherit;cursor:pointer";
      button.addEventListener("click", () => { window.location.href = destination; });
      toolbar.append(button);
    }
    document.documentElement.append(toolbar);
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildToolbar, { once: true });
  } else {
    buildToolbar();
  }
  document.addEventListener("keydown", (event) => {
    if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === "1") window.location.href = home;
    if (event.key === "2") window.location.href = tim;
  });
})();
"#
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let url = initial_url(std::env::args().nth(1).as_deref()).map_err(std::io::Error::other)?;

    #[cfg(target_os = "linux")]
    run_linux_browser(url);

    #[cfg(not(target_os = "linux"))]
    run_native_browser(url)?;

    Ok(())
}

#[cfg(target_os = "linux")]
fn run_linux_browser(start_url: &'static str) {
    use gtk::prelude::*;
    use gtk::{Application, ApplicationWindow, Box as GtkBox, Button, Orientation};
    use webkit2gtk::{
        NavigationPolicyDecision, NavigationPolicyDecisionExt, PolicyDecisionExt,
        PolicyDecisionType, URIRequestExt, WebView, WebViewExt,
    };

    let application = Application::new(Some("com.sputed.brosix"), Default::default());
    application.connect_activate(move |app| {
        let window = ApplicationWindow::new(app);
        window.set_title("brosix");
        window.set_default_size(1280, 800);

        let layout = GtkBox::new(Orientation::Vertical, 0);
        let toolbar = GtkBox::new(Orientation::Horizontal, 6);
        let home_button = Button::with_label("Brosix");
        let tim_button = Button::with_label("Tim Streams");
        let reload_button = Button::with_label("Reload");
        let webview = WebView::new();

        let home_webview = webview.clone();
        home_button.connect_clicked(move |_| home_webview.load_uri(HOME_URL));
        let tim_webview = webview.clone();
        tim_button.connect_clicked(move |_| tim_webview.load_uri(TIM_URL));
        let reload_webview = webview.clone();
        reload_button.connect_clicked(move |_| reload_webview.reload());

        webview.connect_decide_policy(|_, decision, decision_type| match decision_type {
            PolicyDecisionType::NavigationAction => {
                let Some(navigation) = decision.downcast_ref::<NavigationPolicyDecision>() else {
                    return false;
                };
                let destination = navigation
                    .request()
                    .and_then(|request| request.uri())
                    .map(|uri| uri.to_string())
                    .unwrap_or_default();
                let is_main_frame = navigation.frame_name().is_none();

                if !is_main_frame || is_allowed_destination(&destination) {
                    decision.use_();
                } else {
                    decision.ignore();
                }
                true
            }
            PolicyDecisionType::NewWindowAction => {
                decision.ignore();
                true
            }
            _ => false,
        });

        toolbar.pack_start(&home_button, false, false, 6);
        toolbar.pack_start(&tim_button, false, false, 0);
        toolbar.pack_start(&reload_button, false, false, 0);
        layout.pack_start(&toolbar, false, false, 6);
        layout.pack_start(&webview, true, true, 0);
        window.add(&layout);

        webview.load_uri(start_url);
        window.show_all();
    });
    application.run_with_args(&[] as &[&str]);
}

#[cfg(not(target_os = "linux"))]
fn run_native_browser(url: &str) -> Result<(), Box<dyn std::error::Error>> {
    use tao::event::{Event, WindowEvent};
    use tao::event_loop::{ControlFlow, EventLoop};
    use tao::window::WindowBuilder;
    use wry::WebViewBuilder;

    let event_loop = EventLoop::new();
    let window = WindowBuilder::new()
        .with_title("brosix")
        .with_inner_size(tao::dpi::LogicalSize::new(1280.0, 800.0))
        .build(&event_loop)?;

    let _webview = WebViewBuilder::new()
        .with_url(url)
        .with_initialization_script(browser_toolbar_script())
        .with_navigation_handler(|url| is_allowed_destination(&url))
        .with_new_window_req_handler(|_| false)
        .build(&window)?;

    event_loop.run(move |event, _, control_flow| {
        *control_flow = ControlFlow::Wait;
        if matches!(
            event,
            Event::WindowEvent {
                event: WindowEvent::CloseRequested,
                ..
            }
        ) {
            *control_flow = ControlFlow::Exit;
        }
    });
    #[allow(unreachable_code)]
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::{initial_url, is_allowed_destination, HOME_URL, TIM_URL};

    #[test]
    fn only_the_two_brosix_destinations_are_allowed() {
        assert!(is_allowed_destination(HOME_URL));
        assert!(is_allowed_destination(TIM_URL));
        assert!(!is_allowed_destination("https://sputed.github.io/"));
        assert!(!is_allowed_destination(
            "https://sputed.github.io/brosix/#other"
        ));
        assert!(!is_allowed_destination("https://example.com/"));
        assert!(!is_allowed_destination("javascript:alert(1)"));
    }

    #[test]
    fn the_tim_page_is_the_explicit_alternate_startup_option() {
        assert_eq!(initial_url(Some("--tim")).unwrap(), TIM_URL);
        assert_eq!(initial_url(None).unwrap(), HOME_URL);
        assert!(initial_url(Some("https://example.com")).is_err());
    }
}
