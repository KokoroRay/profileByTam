import { useRef, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useI18n } from '../hooks/useI18n';
import { usePreferences } from '../hooks/usePreferences';

interface FormErrors {
  name?: boolean;
  email?: boolean;
  message?: boolean;
}

const ERROR_COPY = {
  name: { vi: 'Vui lòng nhập tên hoặc tổ chức của bạn.', en: 'Enter your name or organization.' },
  email: { vi: 'Vui lòng nhập địa chỉ email hợp lệ.', en: 'Enter a valid email address.' },
  message: { vi: 'Nội dung lời nhắn cần ít nhất 8 ký tự.', en: 'Include at least 8 characters in your message.' },
};

export function ContactPage() {
  const { t } = useI18n();
  const { showToast } = usePreferences();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  const handleCopy = async (id: string, value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      showToast(t({ vi: `Đã sao chép ${label}`, en: `Copied ${label}` }));
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      showToast(t({ vi: 'Không thể sao chép tự động — hãy chọn thủ công', en: 'Could not copy automatically — please select manually' }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim()) nextErrors.name = true;
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = true;
    if (message.trim().length < 8) nextErrors.message = true;

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    const finalSubject = subject.trim() || `Contact from ${name.trim()} via Portfolio`;
    const body = `${message.trim()}\n\n---\nFrom: ${name.trim()} (${email.trim()})`;
    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(finalSubject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    showToast(
      t({
        vi: 'Đang mở ứng dụng email với nội dung đã soạn sẵn…',
        en: 'Opening your email client with the prepared draft…',
      }),
    );
  };

  return (
    <div className="container">
      <header className="page-header">
        <h1>{t({ vi: 'Liên hệ & Kết nối', en: 'Contact & Direct Channels' })}</h1>
        <p className="page-lead">
          {t({
            vi: 'Sẵn sàng trao đổi về cơ hội Backend Engineer, DevOps / Cloud Engineer hoặc hợp tác xây dựng hệ thống thực tế.',
            en: 'Open to Backend Engineer and DevOps / Cloud Engineer opportunities as well as practical systems collaborations.',
          })}
        </p>
      </header>

      <div className="contact-grid">
        {/* Verified Direct Channels */}
        <section aria-label={t({ vi: 'Kênh liên hệ trực tiếp', en: 'Direct channels' })}>
          <h2 style={{ fontSize: '1.35rem', marginBottom: 16 }}>
            {t({ vi: 'Kênh liên lạc chính thức', en: 'Verified Channels' })}
          </h2>

          <div className="channel-list">
            {PROFILE.socials.map((item) => (
              <div key={item.id} className="channel-row">
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t(item.label)}</div>
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    className="mono"
                    style={{ fontSize: '0.92rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6, wordBreak: 'break-all' }}
                  >
                    <span>{item.handle}</span>
                    {item.external && <ExternalLink size={13} aria-hidden="true" />}
                  </a>
                </div>

                {item.copyValue && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                    onClick={() => handleCopy(item.id, item.copyValue!, t(item.label))}
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check size={14} aria-hidden="true" />
                        <span>{t({ vi: 'Đã chép', en: 'Copied' })}</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} aria-hidden="true" />
                        <span>{t({ vi: 'Sao chép', en: 'Copy' })}</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            ))}

            <div className="channel-row">
              <div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  {t({ vi: 'Hệ thống FHub Live', en: 'Flagship Live Portals' })}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 16px', marginTop: 2 }}>
                  <a
                    href={PROFILE.fhubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mono"
                    style={{ fontSize: '0.92rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}
                  >
                    <span>fhub.com.vn</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.fhubOpsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mono"
                    style={{ fontSize: '0.92rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}
                  >
                    <span>ops.fhub.com.vn</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Accessible Quick Message Draft Form */}
        <section aria-label={t({ vi: 'Soạn email nhanh', en: 'Quick email draft' })}>
          <form className="form-panel" onSubmit={handleSubmit} noValidate>
            <div>
              <h2 style={{ fontSize: '1.35rem' }}>
                {t({ vi: 'Gửi lời nhắn nhanh', en: 'Compose a Message' })}
              </h2>
              <p style={{ fontSize: '0.88rem', marginTop: 4 }}>
                {t({
                  vi: 'Điền thông tin để tạo sẵn email gửi trực tiếp tới tamnguyen.engineer.work@gmail.com.',
                  en: 'Fill out the fields below to prepare a pre-addressed draft to tamnguyen.engineer.work@gmail.com.',
                })}
              </p>
            </div>

            <div className="field-group">
              <label htmlFor="contact-name" className="field-label">
                {t({ vi: 'Họ tên hoặc Công ty', en: 'Your Name or Company' })}
              </label>
              <input
                ref={nameRef}
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                className="field-input"
                placeholder={t({ vi: 'Ví dụ: Trần Minh Quân — Tech Lead…', en: 'e.g. Alex Chen — Engineering Manager…' })}
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <span className="field-error">{t(ERROR_COPY.name)}</span>}
            </div>

            <div className="field-group">
              <label htmlFor="contact-email" className="field-label">
                {t({ vi: 'Email phản hồi', en: 'Reply Email' })}
              </label>
              <input
                ref={emailRef}
                id="contact-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                spellCheck={false}
                className="field-input"
                placeholder="name@company.com…"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <span className="field-error">{t(ERROR_COPY.email)}</span>}
            </div>

            <div className="field-group">
              <label htmlFor="contact-subject" className="field-label">
                {t({ vi: 'Chủ đề (tùy chọn)', en: 'Subject (optional)' })}
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                autoComplete="off"
                className="field-input"
                placeholder={t({ vi: 'Ví dụ: Trao đổi vị trí Backend / DevOps…', en: 'e.g. Backend / DevOps role discussion…' })}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label htmlFor="contact-message" className="field-label">
                {t({ vi: 'Nội dung', en: 'Message' })}
              </label>
              <textarea
                ref={messageRef}
                id="contact-message"
                name="message"
                rows={4}
                className="field-textarea"
                placeholder={t({ vi: 'Chia sẻ ngắn gọn về vị trí, dự án hoặc thời gian trao đổi…', en: 'Share a brief overview of the role, project, or timeline…' })}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <span className="field-error">{t(ERROR_COPY.message)}</span>}
            </div>

            <div>
              <button type="submit" className="btn btn-primary">
                <Send size={15} aria-hidden="true" />
                <span>{t({ vi: 'Mở Email nháp', en: 'Open Email Draft' })}</span>
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
