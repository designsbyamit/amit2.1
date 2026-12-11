/* Supplier Order Assistant, Trident: an interactive prototype. One order, four people, three gates. */
const SYMD='M22.5 6C31.6127 6 39 13.3909 39 22.5081C39 31.3453 32.0594 38.5606 23.3344 38.9954V22.2441C23.3344 19.318 20.9595 16.9459 18.0298 16.9459H6.96872C6.78461 17.4579 6.6251 17.9817 6.49156 18.5157H18.0298C20.0914 18.5157 21.7627 20.185 21.7627 22.2441V39C21.3158 38.9803 20.8735 38.9429 20.4366 38.8883V22.6856C20.4366 21.0727 19.1377 19.7627 17.5276 19.7424L17.4896 19.7422H6.23423C6.14644 20.2577 6.08254 20.7814 6.04371 21.312H17.4896C18.2491 21.312 18.8648 21.927 18.8648 22.6856V38.6142C11.5011 36.9577 6 30.3757 6 22.5081C6 13.3909 13.3873 6 22.5 6ZM38.9986 22.6501C38.9986 22.6473 38.9987 22.6445 38.9987 22.6417V22.6384C38.9987 22.6423 38.9986 22.6462 38.9986 22.6501ZM18.1756 6.59925C17.6429 6.74357 17.121 6.91396 16.6111 7.10888C16.6079 7.11012 16.6046 7.11134 16.6014 7.11258V11.57C16.6014 14.5014 18.9802 16.8779 21.9145 16.8779H38.0047C38.0038 16.8755 38.003 16.8732 38.0022 16.8709C37.9055 16.6062 37.8023 16.3445 37.6926 16.0863C37.6624 16.0152 37.6317 15.9443 37.6006 15.8737C37.5875 15.8441 37.5743 15.8144 37.561 15.7849C37.5608 15.7843 37.5605 15.7837 37.5602 15.7831C37.4882 15.6224 37.4136 15.463 37.3366 15.3051H21.9145C19.8496 15.3051 18.1756 13.6328 18.1756 11.57V6.59925ZM20.9798 6.09586C20.9097 6.10226 20.8398 6.1091 20.7699 6.11638C20.7079 6.12285 20.6459 6.1296 20.584 6.13675C20.5437 6.14142 20.5034 6.14631 20.4631 6.15127C20.2161 6.18167 19.9708 6.21751 19.7273 6.25871C19.6245 6.2761 19.5221 6.29444 19.4199 6.31373C19.4151 6.31463 19.4103 6.31555 19.4055 6.31647V11.0294L19.4058 11.0675C19.4262 12.6785 20.7398 13.9782 22.3573 13.9782H36.6123C36.5724 13.9125 36.532 13.8471 36.4913 13.782C36.4466 13.7107 36.4015 13.6398 36.3558 13.5692C36.2718 13.4396 36.1861 13.3113 36.0986 13.1842C36.0948 13.1786 36.0909 13.173 36.0871 13.1674C36.0662 13.1372 36.0453 13.1071 36.0243 13.077C36.0238 13.0764 36.0234 13.0758 36.023 13.0752C35.9786 13.0118 35.9338 12.9487 35.8885 12.8859C35.8837 12.8793 35.8789 12.8727 35.8741 12.866C35.7615 12.7105 35.6464 12.5569 35.5286 12.4055H22.3573C21.5965 12.4055 20.9798 11.7894 20.9798 11.0294V6.09586Z'
const MARK=(s=28)=>`<svg class="logo" width="${s}" height="${s}" viewBox="5.5 5.5 34 34" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" fill="#0F1115" d="${SYMD}"/></svg>`
const LOGO=(h=34)=>`<svg class="logofull" height="${h}" viewBox="5 5 195 35" role="img" aria-label="Trident" style="width:auto">
<path d="M22.5 6C31.6127 6 39 13.3909 39 22.5081C39 31.3453 32.0594 38.5606 23.3344 38.9954V22.2441C23.3344 19.318 20.9595 16.9459 18.0298 16.9459H6.96872C6.78461 17.4579 6.6251 17.9817 6.49156 18.5157H18.0298C20.0914 18.5157 21.7627 20.185 21.7627 22.2441V39C21.3158 38.9803 20.8735 38.9429 20.4366 38.8883V22.6856C20.4366 21.0727 19.1377 19.7627 17.5276 19.7424L17.4896 19.7422H6.23423C6.14644 20.2577 6.08254 20.7814 6.04371 21.312H17.4896C18.2491 21.312 18.8648 21.927 18.8648 22.6856V38.6142C11.5011 36.9577 6 30.3757 6 22.5081C6 13.3909 13.3873 6 22.5 6ZM38.9986 22.6501C38.9986 22.6473 38.9987 22.6445 38.9987 22.6417V22.6384C38.9987 22.6423 38.9986 22.6462 38.9986 22.6501ZM18.1756 6.59925C17.6429 6.74357 17.121 6.91396 16.6111 7.10888C16.6079 7.11012 16.6046 7.11134 16.6014 7.11258V11.57C16.6014 14.5014 18.9802 16.8779 21.9145 16.8779H38.0047C38.0038 16.8755 38.003 16.8732 38.0022 16.8709C37.9055 16.6062 37.8023 16.3445 37.6926 16.0863C37.6624 16.0152 37.6317 15.9443 37.6006 15.8737C37.5875 15.8441 37.5743 15.8144 37.561 15.7849C37.5608 15.7843 37.5605 15.7837 37.5602 15.7831C37.4882 15.6224 37.4136 15.463 37.3366 15.3051H21.9145C19.8496 15.3051 18.1756 13.6328 18.1756 11.57V6.59925ZM20.9798 6.09586C20.9097 6.10226 20.8398 6.1091 20.7699 6.11638C20.7079 6.12285 20.6459 6.1296 20.584 6.13675C20.5437 6.14142 20.5034 6.14631 20.4631 6.15127C20.2161 6.18167 19.9708 6.21751 19.7273 6.25871C19.6245 6.2761 19.5221 6.29444 19.4199 6.31373C19.4151 6.31463 19.4103 6.31555 19.4055 6.31647V11.0294L19.4058 11.0675C19.4262 12.6785 20.7398 13.9782 22.3573 13.9782H36.6123C36.5724 13.9125 36.532 13.8471 36.4913 13.782C36.4466 13.7107 36.4015 13.6398 36.3558 13.5692C36.2718 13.4396 36.1861 13.3113 36.0986 13.1842C36.0948 13.1786 36.0909 13.173 36.0871 13.1674C36.0662 13.1372 36.0453 13.1071 36.0243 13.077C36.0238 13.0764 36.0234 13.0758 36.023 13.0752C35.9786 13.0118 35.9338 12.9487 35.8885 12.8859C35.8837 12.8793 35.8789 12.8727 35.8741 12.866C35.7615 12.7105 35.6464 12.5569 35.5286 12.4055H22.3573C21.5965 12.4055 20.9798 11.7894 20.9798 11.0294V6.09586Z" fill-rule="evenodd" clip-rule="evenodd" fill="#0F1115"/>
<path d="M194.857 30.9971V13.7891H198.673V30.9971H194.857Z" fill="#0F1115"/>
<path d="M184.708 31.3362C184.02 31.3362 183.396 31.2002 182.836 30.9282C182.292 30.6562 181.86 30.2562 181.54 29.7282C181.236 29.2002 181.084 28.5442 181.084 27.7602C181.084 27.0242 181.228 26.4242 181.516 25.9602C181.804 25.4802 182.212 25.1042 182.74 24.8322C183.268 24.5442 183.9 24.3122 184.636 24.1362C185.388 23.9442 186.212 23.7842 187.108 23.6562C187.636 23.5602 188.06 23.4722 188.38 23.3922C188.7 23.3122 188.94 23.2002 189.1 23.0562C189.26 22.8962 189.34 22.6722 189.34 22.3842C189.34 21.9682 189.188 21.6242 188.884 21.3522C188.596 21.0642 188.14 20.9202 187.516 20.9202C187.084 20.9202 186.684 21.0002 186.316 21.1602C185.948 21.3042 185.636 21.5362 185.38 21.8562C185.14 22.1602 184.964 22.5362 184.852 22.9842L181.444 22.0722C181.62 21.3522 181.892 20.7362 182.26 20.2242C182.644 19.7122 183.1 19.2882 183.628 18.9522C184.172 18.6162 184.78 18.3762 185.452 18.2322C186.124 18.0722 186.844 17.9922 187.612 17.9922C188.892 17.9922 189.932 18.2002 190.732 18.6162C191.548 19.0322 192.148 19.6722 192.532 20.5362C192.932 21.4002 193.132 22.4962 193.132 23.8242V25.8162C193.132 26.3762 193.14 26.9522 193.156 27.5442C193.188 28.1202 193.22 28.6962 193.252 29.2722C193.284 29.8482 193.332 30.4242 193.396 31.0002H189.988C189.924 30.6002 189.868 30.1442 189.82 29.6322C189.772 29.1042 189.732 28.5602 189.7 28.0002H189.268C189.06 28.6242 188.748 29.1922 188.332 29.7042C187.916 30.2162 187.396 30.6162 186.772 30.9042C186.164 31.1922 185.476 31.3362 184.708 31.3362ZM186.46 28.5762C186.732 28.5762 187.02 28.5282 187.324 28.4322C187.628 28.3202 187.916 28.1682 188.188 27.9762C188.46 27.7842 188.7 27.5522 188.908 27.2802C189.132 26.9922 189.3 26.6642 189.412 26.2962L189.364 24.5682L189.892 24.6642C189.62 24.8562 189.3 25.0082 188.932 25.1202C188.58 25.2322 188.212 25.3202 187.828 25.3842C187.46 25.4482 187.092 25.5202 186.724 25.6002C186.372 25.6642 186.052 25.7522 185.764 25.8642C185.476 25.9762 185.244 26.1362 185.068 26.3442C184.908 26.5362 184.828 26.8002 184.828 27.1362C184.828 27.5682 184.98 27.9202 185.284 28.1922C185.588 28.4482 185.98 28.5762 186.46 28.5762Z" fill="#0F1115"/>
<path d="M175.308 31.3331C174.508 31.3331 173.812 31.1811 173.22 30.8771C172.628 30.5731 172.148 30.1171 171.78 29.5091C171.412 28.8851 171.156 28.1251 171.012 27.2291H170.58L170.532 30.9971H167.34V24.9971V13.7891H171.204V17.9171C171.204 18.3011 171.18 18.7171 171.132 19.1651C171.084 19.5971 171.012 20.0531 170.916 20.5331C170.836 20.9971 170.74 21.4851 170.628 21.9971H171.156C171.364 21.1171 171.652 20.3891 172.02 19.8131C172.388 19.2211 172.852 18.7811 173.412 18.4931C173.972 18.1891 174.62 18.0371 175.356 18.0371C176.396 18.0371 177.3 18.3091 178.068 18.8531C178.836 19.3811 179.428 20.1411 179.844 21.1331C180.276 22.1251 180.492 23.3171 180.492 24.7091C180.492 26.0851 180.276 27.2691 179.844 28.2611C179.428 29.2531 178.828 30.0131 178.044 30.5411C177.276 31.0691 176.364 31.3331 175.308 31.3331ZM173.868 28.2131C174.396 28.2131 174.852 28.0691 175.236 27.7811C175.636 27.4771 175.94 27.0611 176.148 26.5331C176.356 25.9891 176.46 25.3651 176.46 24.6611C176.46 23.9411 176.356 23.3251 176.148 22.8131C175.956 22.2851 175.668 21.8771 175.284 21.5891C174.916 21.2851 174.476 21.1331 173.964 21.1331C173.628 21.1331 173.316 21.1971 173.028 21.3251C172.74 21.4371 172.484 21.6051 172.26 21.8291C172.036 22.0371 171.844 22.2851 171.684 22.5731C171.524 22.8451 171.404 23.1411 171.324 23.4611C171.244 23.7811 171.204 24.1011 171.204 24.4211V24.8771C171.204 25.2611 171.252 25.6451 171.348 26.0291C171.46 26.4131 171.62 26.7731 171.828 27.1091C172.052 27.4451 172.332 27.7171 172.668 27.9251C173.004 28.1171 173.404 28.2131 173.868 28.2131Z" fill="#0F1115"/>
<path d="M159.602 31.3362C158.306 31.3362 157.17 31.0882 156.194 30.5922C155.218 30.0962 154.45 29.3522 153.89 28.3602C153.346 27.3682 153.074 26.1282 153.074 24.6402C153.074 23.1522 153.346 21.9202 153.89 20.9442C154.45 19.9522 155.226 19.2162 156.218 18.7362C157.21 18.2402 158.338 17.9922 159.602 17.9922C160.898 17.9922 162.034 18.2402 163.01 18.7362C164.002 19.2322 164.77 19.9762 165.314 20.9682C165.874 21.9442 166.154 23.1762 166.154 24.6642C166.154 26.1842 165.866 27.4402 165.29 28.4322C164.714 29.4242 163.93 30.1602 162.938 30.6402C161.946 31.1042 160.834 31.3362 159.602 31.3362ZM159.698 28.5282C160.274 28.5282 160.746 28.3922 161.114 28.1202C161.498 27.8482 161.786 27.4402 161.978 26.8962C162.17 26.3522 162.266 25.6882 162.266 24.9042C162.266 24.0562 162.162 23.3442 161.954 22.7682C161.746 22.1762 161.442 21.7282 161.042 21.4242C160.642 21.1042 160.13 20.9442 159.506 20.9442C158.962 20.9442 158.498 21.0802 158.114 21.3522C157.73 21.6242 157.442 22.0322 157.25 22.5762C157.058 23.1202 156.962 23.7922 156.962 24.5922C156.962 25.8882 157.202 26.8722 157.682 27.5442C158.162 28.2002 158.834 28.5282 159.698 28.5282Z" fill="#0F1115"/>
<path d="M148.049 30.9971V13.7891H151.865V30.9971H148.049Z" fill="#0F1115"/>
<path d="M138.169 31.3323C136.857 31.3323 135.681 31.0283 134.641 30.4203C133.617 29.8123 132.801 28.9163 132.193 27.7323C131.601 26.5323 131.305 25.0443 131.305 23.2683C131.305 21.9563 131.473 20.7803 131.809 19.7403C132.161 18.7003 132.673 17.8203 133.345 17.1003C134.033 16.3643 134.873 15.8043 135.865 15.4203C136.873 15.0203 138.033 14.8203 139.345 14.8203C140.353 14.8203 141.257 14.9403 142.057 15.1803C142.873 15.4043 143.569 15.7323 144.145 16.1643C144.721 16.5963 145.161 17.1083 145.465 17.7003C145.785 18.2923 145.945 18.9563 145.945 19.6923L142.321 20.7483C142.305 20.1403 142.153 19.6363 141.865 19.2363C141.593 18.8203 141.225 18.5083 140.761 18.3003C140.297 18.0763 139.769 17.9643 139.177 17.9643C138.361 17.9643 137.665 18.1483 137.089 18.5163C136.529 18.8843 136.105 19.4523 135.817 20.2203C135.529 20.9883 135.385 21.9403 135.385 23.0763C135.385 23.9403 135.465 24.7003 135.625 25.3563C135.785 25.9963 136.033 26.5323 136.369 26.9643C136.705 27.3963 137.121 27.7243 137.617 27.9483C138.113 28.1563 138.689 28.2603 139.345 28.2603C140.017 28.2603 140.593 28.1563 141.073 27.9483C141.553 27.7403 141.929 27.4283 142.201 27.0123C142.489 26.5803 142.633 26.0443 142.633 25.4043H139.873V22.6683H146.425V25.7163V30.9963H143.809L143.737 26.9883H143.305C143.065 27.9323 142.729 28.7323 142.297 29.3883C141.865 30.0283 141.313 30.5163 140.641 30.8523C139.969 31.1723 139.145 31.3323 138.169 31.3323Z" fill="#0F1115"/>
<path d="M123.694 31.3082C122.19 31.3082 121.086 30.9162 120.382 30.1322C119.678 29.3322 119.326 28.0762 119.326 26.3642V21.3482H117.574L117.646 18.3962H118.774C119.35 18.3802 119.774 18.2762 120.046 18.0842C120.334 17.8922 120.518 17.5562 120.598 17.0762L120.886 15.4922H123.046V18.3242H126.094V21.4682H123.046V26.1722C123.046 26.7162 123.182 27.1162 123.454 27.3722C123.726 27.6282 124.134 27.7562 124.678 27.7562C124.966 27.7562 125.238 27.7242 125.494 27.6602C125.766 27.5962 125.998 27.5082 126.19 27.3962V30.9482C125.678 31.1082 125.214 31.2042 124.798 31.2362C124.382 31.2842 124.014 31.3082 123.694 31.3082Z" fill="#0F1115"/>
<path d="M104.545 31.0002V23.4402V18.3282H107.665L107.713 22.2402H108.169C108.361 21.2962 108.641 20.5122 109.009 19.8882C109.393 19.2482 109.881 18.7762 110.473 18.4722C111.065 18.1522 111.769 17.9922 112.585 17.9922C114.057 17.9922 115.177 18.5042 115.945 19.5282C116.713 20.5522 117.097 22.1682 117.097 24.3762V31.0002H113.209V24.8322C113.209 23.5682 113.025 22.6482 112.657 22.0722C112.305 21.4962 111.769 21.2082 111.049 21.2082C110.457 21.2082 109.969 21.3922 109.585 21.7602C109.201 22.1122 108.905 22.6082 108.697 23.2482C108.505 23.8722 108.409 24.5922 108.409 25.4082V31.0002H104.545Z" fill="#0F1115"/>
<path d="M97.5847 31.3362C96.5127 31.3362 95.5607 31.1922 94.7287 30.9042C93.8967 30.6162 93.1927 30.2002 92.6167 29.6562C92.0567 29.0962 91.6247 28.4162 91.3207 27.6162C91.0327 26.8162 90.8887 25.9122 90.8887 24.9042C90.8887 23.9122 91.0247 22.9922 91.2967 22.1442C91.5847 21.2962 92.0007 20.5682 92.5447 19.9602C93.1047 19.3362 93.7847 18.8562 94.5847 18.5202C95.4007 18.1682 96.3127 17.9922 97.3207 17.9922C98.3447 17.9922 99.2407 18.1602 100.009 18.4962C100.793 18.8322 101.433 19.3202 101.929 19.9602C102.441 20.6002 102.809 21.3842 103.033 22.3122C103.257 23.2242 103.321 24.2562 103.225 25.4082L93.4087 25.5042V23.4642L100.945 23.3922L99.6727 24.3762C99.7847 23.5762 99.7367 22.9282 99.5287 22.4322C99.3367 21.9202 99.0487 21.5522 98.6647 21.3282C98.2807 21.0882 97.8487 20.9682 97.3687 20.9682C96.8087 20.9682 96.3127 21.1202 95.8807 21.4242C95.4647 21.7282 95.1447 22.1682 94.9207 22.7442C94.6967 23.3042 94.5847 23.9922 94.5847 24.8082C94.5847 26.1202 94.8567 27.0722 95.4007 27.6642C95.9607 28.2562 96.6807 28.5522 97.5607 28.5522C97.9927 28.5522 98.3447 28.4962 98.6167 28.3842C98.9047 28.2722 99.1367 28.1282 99.3127 27.9522C99.5047 27.7602 99.6487 27.5522 99.7447 27.3282C99.8407 27.0882 99.9207 26.8562 99.9847 26.6322L103.369 27.3042C103.257 27.8802 103.065 28.4162 102.793 28.9122C102.537 29.3922 102.177 29.8162 101.713 30.1842C101.249 30.5522 100.673 30.8322 99.9847 31.0242C99.3127 31.2322 98.5127 31.3362 97.5847 31.3362Z" fill="#0F1115"/>
<path d="M81.7775 31.3331C80.7535 31.3331 79.8415 31.0691 79.0415 30.5411C78.2575 30.0131 77.6415 29.2531 77.1935 28.2611C76.7455 27.2531 76.5215 26.0371 76.5215 24.6131C76.5215 23.3171 76.7135 22.1731 77.0975 21.1811C77.4815 20.1891 78.0495 19.4211 78.8015 18.8771C79.5535 18.3171 80.4895 18.0371 81.6095 18.0371C82.3935 18.0371 83.0575 18.1811 83.6015 18.4691C84.1615 18.7571 84.6255 19.1971 84.9935 19.7891C85.3615 20.3651 85.6575 21.1011 85.8815 21.9971H86.4095C86.3135 21.4691 86.2175 20.9571 86.1215 20.4611C86.0255 19.9651 85.9455 19.5011 85.8815 19.0691C85.8335 18.6371 85.8095 18.2531 85.8095 17.9171V13.7891H89.6975V25.0211V30.9971H86.5055L86.4575 27.2291H85.9775C85.8015 28.1891 85.5295 28.9731 85.1615 29.5811C84.7935 30.1731 84.3215 30.6131 83.7455 30.9011C83.1855 31.1891 82.5295 31.3331 81.7775 31.3331ZM83.1695 28.2131C83.6335 28.2131 84.0335 28.1171 84.3695 27.9251C84.7055 27.7171 84.9775 27.4451 85.1855 27.1091C85.4095 26.7731 85.5695 26.4131 85.6655 26.0291C85.7615 25.6451 85.8095 25.2611 85.8095 24.8771V24.4211C85.8095 24.1011 85.7695 23.7811 85.6895 23.4611C85.6095 23.1411 85.4895 22.8451 85.3295 22.5731C85.1855 22.2851 85.0015 22.0371 84.7775 21.8291C84.5535 21.6051 84.2975 21.4371 84.0095 21.3251C83.7215 21.1971 83.4175 21.1331 83.0975 21.1331C82.5695 21.1331 82.1215 21.2851 81.7535 21.5891C81.3855 21.8771 81.0975 22.2851 80.8895 22.8131C80.6815 23.3411 80.5775 23.9571 80.5775 24.6611C80.5775 25.3651 80.6815 25.9891 80.8895 26.5331C81.1135 27.0611 81.4175 27.4771 81.8015 27.7811C82.2015 28.0691 82.6575 28.2131 83.1695 28.2131Z" fill="#0F1115"/>
<path d="M71.4258 31V18.328H75.2898V31H71.4258ZM73.3698 16.648C72.6338 16.648 72.0658 16.496 71.6658 16.192C71.2818 15.888 71.0898 15.44 71.0898 14.848C71.0898 14.24 71.2818 13.784 71.6658 13.48C72.0658 13.16 72.6338 13 73.3698 13C74.1218 13 74.6898 13.16 75.0738 13.48C75.4738 13.784 75.6738 14.24 75.6738 14.848C75.6738 15.424 75.4738 15.872 75.0738 16.192C74.6898 16.496 74.1218 16.648 73.3698 16.648Z" fill="#0F1115"/>
<path d="M61.8145 30.9991V24.9991V18.3271H64.9825L65.0545 22.7191H65.5105C65.6225 21.5671 65.8305 20.6551 66.1345 19.9831C66.4385 19.2951 66.8705 18.7991 67.4305 18.4951C68.0065 18.1911 68.7025 18.0391 69.5185 18.0391C69.6785 18.0391 69.8465 18.0471 70.0225 18.0631C70.1985 18.0791 70.3985 18.1191 70.6225 18.1831L70.4545 22.3111C70.1825 22.1831 69.8945 22.0951 69.5905 22.0471C69.3025 21.9991 69.0385 21.9751 68.7985 21.9751C68.1905 21.9751 67.6625 22.1031 67.2145 22.3591C66.7825 22.5991 66.4385 22.9671 66.1825 23.4631C65.9265 23.9591 65.7665 24.5831 65.7025 25.3351V30.9991H61.8145Z" fill="#0F1115"/>
<path d="M52.8968 30.9963V15.1562H56.7848V30.9963H52.8968ZM48.3848 18.3963V15.1562H61.3448V18.3963H48.3848Z" fill="#0F1115"/>
</svg>`
const DEMO=/[?&]demo=1/.test(location.search),REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches
const CO='Trident',APP='Supplier Order Assistant'
const SP=`<svg class="spark" viewBox="0 0 16 16"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7C5CFF"/><stop offset="1" stop-color="#22C7E8"/></linearGradient></defs><path fill="url(#g)" d="M8 0l1.7 5.1L15 7l-5.3 1.9L8 14l-1.7-5.1L1 7l5.3-1.9z"/></svg>`
const I={bell:`<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 14V9a5 5 0 0110 0v5l1.5 1.5h-13zM8.5 17.5h3"/></svg>`,help:`<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10" cy="10" r="7.5"/><path d="M8 8a2 2 0 113 1.7c-.7.4-1 .8-1 1.6M10 14v.2"/></svg>`,send:`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2L7 9M14 2l-4.5 12-2.5-5-5-2.5z"/></svg>`,search:`<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="#666A74" stroke-width="1.5"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/></svg>`,check:`<svg viewBox="0 0 10 10" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 5.2l2 2 4-4.4"/></svg>`,x:`<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4l8 8M12 4l-8 8"/></svg>`,xs:`<svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4l8 8M12 4l-8 8"/></svg>`,filter:`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2.5 4h11M4.5 8h7M6.5 12h3"/></svg>`,cog:`<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>`,out:`<svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 4H4.5v12H8M12 6l4 4-4 4M16 10H8"/></svg>`,reset:`<svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 10a6 6 0 1 0 2-4.5M4 4v3h3"/></svg>`,chev:`<svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 4.5l3 3 3-3"/></svg>`,warn:`<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" style="flex:none;margin-top:2px"><path d="M8 2l6.5 11.5h-13zM8 6.5v3.5M8 12v.3"/></svg>`}
const PEOPLE={ops:{n:'David Paul',r:'Procurement operations',i:'DP',c:'',mail:'david.paul@trident.com',does:'Validates what the agent read'},buyer:{n:'Adrian Smith',r:'Buyer',i:'AS',c:'p2',mail:'adrian.smith@trident.com',does:'Decides prices, terms and costs, and replies'},gr:{n:'Rajan Nair',r:'Goods recipient',i:'RN',c:'p3',mail:'rajan.nair@trident.com',does:'Decides quantity and delivery'},admin:{n:'Emma Hudson',r:'Administrator',i:'EH',c:'p4',mail:'emma.hudson@trident.com',does:'Connects systems and sets the agent'}}
const FIELDS=[['supplier','Supplier','294730',99],['sname','Supplier name','Helios Components AG',99],['purch','Purchaser','FR0L',97],['terms','Payment terms','GI15: Net 45 days after invoice date',79],['created','Created on','Jan 5, 2026',98],['inco','Incoterms','EXW',99],['total','Total net value','EUR 164,865',92],['items','Number of items','6',99],['delivery','Delivery (header)','Week 13, 2026 (estimated)',62],['costs','Additional costs','EUR 65.00',88]]
const LINES=[['1001','SKU-8821-B','Steuerungsmodul Rev.B','2,400','25.03','Jun 4, 2026'],['1002','SKU-4410-A','PCBC 40-pin','2,000','22.65','Jun 4, 2026'],['1003','SKU-4411-B','PCBC 40-pin -2','1,800','22.39','Jun 4, 2026'],['1004','SKU-4412-C','Widerstandsnetzwerk 4.7kΩ','1,500','12.80','Jul 14, 2026']]
const DIFFS1=()=>[
 {id:'total',g:'Order',f:'Total value',po:'€142,800',oc:'€164,865',d:'+€22,065 (15.4%)',sev:'High',why:'The unit price change on line 1001 times quantity. Approving overpays by €22,065.',own:'buyer',sug:'reject'},
 {id:'terms',g:'Order',f:'Payment terms',po:'Net 30',oc:'Net 45',d:'+15 days',sev:'High',why:'Read from “45 Tage netto”. More than 5 extra days needs finance approval.',own:'buyer',sug:'reject'},
 {id:'costs',g:'Order',f:'Additional costs',po:'None',oc:'€65.00',d:'New cost',sev:'Medium',why:'A freight charge that is not on the PO, within the usual range for this route.',own:'buyer',sug:'accept'},
 {id:'price',g:'Line items',f:'Line 1001 · Unit price',po:'€15.83',oc:'€25.03',d:'+58%',sev:'High',why:'No price change was agreed. This drives the €22,065 increase.',own:'buyer',sug:'reject'},
 {id:'desc',g:'Line items',f:'Line 1001 · Description',po:'Microcontroller Module Rev.B',oc:'Steuerungsmodul Rev.B',d:'German term',sev:'Low',why:'The same part, named in German. No functional difference.',own:'buyer',sug:'accept'},
 {id:'qty',g:'Line items',f:'Line 1002 · Quantity',po:'2,500',oc:'2,000',d:'500 fewer units',sev:'Medium',why:'Only 2,000 confirmed. 620 in stock may cover the gap; the store decides.',own:'gr',sug:null},
 {id:'date',g:'Line items',f:'Line 1004 · Delivery date',po:'Jun 4',oc:'Jul 14',d:'40 days later',sev:'High',why:'Six weeks late. Two production orders depend on this line.',own:'gr',sug:null}]
const DIFFS2=()=>[
 {id:'terms2',g:'Order',f:'Payment terms',po:'Net 30',oc:'Net 35',d:'+5 days',sev:'Medium',why:'Read from “35 Tage netto”. Within the 5 extra days a buyer can approve alone.',own:'buyer',sug:'accept'},
 {id:'price2',g:'Line items',f:'Line 1001 · Unit price',po:'€15.83',oc:'€25.03',d:'+58%',sev:'High',why:'Unchanged from version 1, where it was rejected. Escalation suggested.',own:'buyer',sug:'reject'}]
const OTHERS=[['4994546960','1505456','Orion Tech Ltd.','71,800','08.04.26','4 differences','High','In review'],['4994546960','1505982','Cascadia Polymers','25,450','07.04.26','3 differences','High','In review'],['4994546961','1505365','Nebula Systems','39,600','06.04.26','Price +8.4%, 7 days late','High','In review'],['4994546962','1505974','Quantum Electronics','26,300','31.03.26','Price +6.1%, 3 days late','High','In review'],['4994546963','1505683','Stellar Innovations','10,750','26.03.26','Price +2.3%, payment terms','Medium','In review'],['4994546964','1505246','Apollo Devices','56,900','23.03.26','Price +1.1%, incoterms','Medium','In review'],['4994546965','1505867','Cosmos Circuitry','70,500','05.04.26','Price +1.4%','Medium','In review'],['4994546966','1505795','Lunar Tech Solutions','37,200','02.04.26','Price +0.5%','Low','In review'],['4994546967','1505680','Solaris Works','14,600','11.03.26','Payment terms','Low','Resolved']]
const OPS_OTHERS=[['4994546960','1505900','Orion Tech Ltd.','2,800','08.04.26 10:15',95,'New'],['4994546960','1505901','Cascadia Polymers','5,450','07.04.26 11:18',92,'Validated'],['4994546961','1505902','Nebula Systems','9,600','06.04.26 12:11',90,'Validated'],['4994546962','1505903','Quantum Electronics','6,300','31.03.26 11:10',94,'Validated'],['4994546963','1505904','Stellar Innovations','10,750','26.03.26 16:21',89,'Validated'],['4994546967','1505907','Solaris Works','14,600','11.03.26 10:16',96,'Processed']]
const fresh=()=>({user:null,view:'login',tab:null,picked:'ops',conn:{mail:true,erp:true},autonomy:'guided',prefs:{sugg:true,email:true,lang:'English',tz:'Europe/Berlin'},dd:null,
 o:{ver:1,stage:'read',lines:LINES.map(l=>[...l]),ledited:{},fields:Object.fromEntries(FIELDS.map(f=>[f[0],f[2]])),edited:{},editing:false,diffs:DIFFS1(),saved:{buyer:false,gr:false},sent:false,closed:false},
 events:[{d:'8 Apr 2026',t:'14:04',who:'agent',x:'Confirmation 1505899 received by email and read: 10 header fields and 4 lines, 87% average confidence.'},{d:'8 Apr 2026',t:'14:03',who:'sys',x:'Email from Helios Components AG with 2 attachments.'}],
 fx:{},typing:false,chat:[],menu:false,bell:false,help:false,filt:false,dialog:null,toast:null,coach:true,flash:null,view2:'All',q:'',fStatus:{'In review':true,'Resolved':true},tone:'Professional'})
let S=fresh()
const now=()=>{const d=new Date();return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`}
const log=(who,x)=>S.events.unshift({d:'Today',t:now(),who,x})
const toast=(t)=>{S.toast=t;clearTimeout(window._tt);window._tt=setTimeout(()=>{const el=document.querySelector('.toast');if(el)el.classList.add('out');setTimeout(()=>{S.toast=null;render()},220)},2600)}
const role=()=>S.user,O=()=>S.o
const decided=(d)=>d.dec==='accept'||d.dec==='reject'
const allDone=(r)=>O().diffs.filter(d=>d.own===r).every(decided)
const chip=(s)=>`<span class="chip ${{High:'c-high',Medium:'c-med',Low:'c-low'}[s]}"><i></i>${s}</span>`
const avatar=(r,cls='')=>`<span class="av ${PEOPLE[r].c} ${cls}">${PEOPLE[r].i}</span>`
const cdot=(c)=>`<span class="cdot" title="Agent confidence"><i style="background:${c<70?'var(--high)':c<90?'var(--med)':'var(--low)'}"></i>${c}%</span>`
const node=(w,sm)=>w==='agent'?`<span class="av ${sm?'sm':''} ag">✦</span>`:w==='sys'?`<span class="av ${sm?'sm':''}" style="background:#fff;box-shadow:inset 0 0 0 1px var(--line-2);color:var(--ink-3)">${I.cog}</span>`:avatar(w,sm?'sm':'')
const stageInfo=()=>{const o=O();if(o.closed)return['Closed','ok'];if(o.ver===2&&!o.sent)return['Version 2 to review','new'];if(o.sent)return['Reply sent','ok'];if(o.stage==='read')return['To validate','new'];if(!o.saved.buyer||!o.saved.gr)return['In review','wip'];return['Ready to reply','wip']}

/* ---------- shell ---------- */
const bellMenu=()=>`<div class="menu" style="width:380px;max-height:440px;overflow:auto"><div class="mh"><span class="t-sub">Notifications</span><span class="t-small">${Math.min(7,S.events.length)} latest</span></div>${S.events.slice(0,7).map(e=>`<div class="note">${node(e.who,true)}<div><div style="font-size:13.5px">${e.x}</div><div class="t-small">${e.d}, ${e.t}</div></div></div>`).join('')}</div>`
const helpMenu=()=>`<div class="menu" style="width:300px" role="menu"><div class="mh"><span class="t-sub">Help</span></div><div class="t-small" style="padding:8px 10px 10px;line-height:1.5">Three gates keep people in charge: operations validates the reading, each owner decides their differences, and the buyer sends the reply.</div></div>`
/** One dropdown for every choice. id names it, act is what a pick does. */
const sel=(id,val,opts,act,cls='')=>`<div class="sel ${cls}"><button type="button" data-a="dd" data-id="${id}" aria-haspopup="listbox" aria-expanded="${S.dd===id}">${(opts.find(o=>(o.v??o)===val)||{}).l??val}${I.chev}</button>${S.dd===id?`<div class="opts" role="listbox">${opts.map(o=>{const v=o.v??o,l=o.l??o;return `<button type="button" role="option" aria-selected="${v===val}" data-a="${act}" data-v="${v}"><span>${l}${o.s?`<small>${o.s}</small>`:''}</span>${v===val?I.check:''}</button>`}).join('')}</div>`:''}</div>`
function shell(inner){
  const u=PEOPLE[role()]
  return `<div class="top"><button class="brand" data-a="home" aria-label="${APP} home">${MARK(28)}<span class="co">${CO}</span><span class="sep"></span><span class="app">${APP}</span></button><span class="sp"></span>
  <span class="anc"><button class="ic" data-a="bell" aria-label="Notifications" aria-haspopup="true" aria-expanded="${S.bell}">${I.bell}${S.events.length>2?'<span class="dot"></span>':''}</button>${S.bell?bellMenu():''}</span>
  <span class="anc"><button class="ic" data-a="help" aria-label="Help" aria-haspopup="true" aria-expanded="${S.help}">${I.help}</button>${S.help?helpMenu():''}</span>
  <span class="anc"><button class="me" data-a="menu" aria-label="Your profile" aria-haspopup="true" aria-expanded="${S.menu}">${avatar(role())}<span class="n">${u.n}</span>${I.chev}</button>
  ${S.menu?`<div class="menu" role="menu"><div style="padding:10px 10px 8px;display:flex;gap:10px;align-items:center">${avatar(role())}<div><div class="b">${u.n}</div><div class="t-small">${u.r}</div></div></div><hr>
   <button data-a="settings">${I.cog}Settings</button><hr><div class="t-lab" style="padding:4px 10px">Switch user</div>
   ${['ops','buyer','gr','admin'].filter(r=>r!==role()).map(r=>`<button data-a="switch" data-r="${r}">${avatar(r,'sm')}<span>${PEOPLE[r].n}<span class="t-small"> · ${PEOPLE[r].r}</span></span></button>`).join('')}
   <hr><button data-a="reset">${I.reset}Reset the prototype</button><button data-a="signout">${I.out}Sign out</button></div>`:''}</span>
  </div>${inner}${dialog()}${S.toast?`<div class="toast"><span style="width:18px;height:18px;border-radius:99px;background:var(--low);display:grid;place-items:center">${I.check}</span>${S.toast}</div>`:''}${coach()}`}

/* ---------- login ---------- */

const FX_DOC=`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="M7 3.5h6.5L18 8v12.5H7z"/></svg>`
const FX_OK=`<svg width="26" height="26" viewBox="0 0 26 26"><circle cx="13" cy="13" r="13" fill="#E6E6EA"/><path d="M7.5 13.4l3.6 3.6 7.4-7.6" fill="none" stroke="#14121C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
const FX_WARN=`<svg width="28" height="28" viewBox="0 0 28 28"><path d="M14 3.5l11.5 20h-23z" fill="#F1F0F4" stroke="#F1F0F4" stroke-width="3" stroke-linejoin="round"/><path d="M14 11v6" stroke="#14121C" stroke-width="2.4" stroke-linecap="round"/><circle cx="14" cy="20.4" r="1.4" fill="#14121C"/></svg>`
const FX_STAR=`<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"><path d="M26 6c2.4 13.6 6.4 17.6 20 20-13.6 2.4-17.6 6.4-20 20-2.4-13.6-6.4-17.6-20-20 13.6-2.4 17.6-6.4 20-20z"/><path d="M48 36c1.2 6.2 3 8 9 9-6 1-7.8 2.8-9 9-1.2-6.2-3-8-9-9 6-1 7.8-2.8 9-9z"/></svg>`
function flowScene(){
 const inp=(y,t,k,d)=>`<div class="fx-c fx-in" style="left:62px;top:${y}px;--d:${d}s"><i class="fx-ic">${FX_DOC}</i><div><b>${t}</b><em>${k}</em></div></div>`
 const chk=(y,t,st,ok,d)=>`<div class="fx-c fx-ck${ok?'':' warn'}" style="left:801px;top:${y}px;--d:${d}s"><b>${t}</b><div class="fx-row">${ok?FX_OK:FX_WARN}<span>${st}</span><u><s></s></u></div></div>`
 return `<div class="fx" aria-hidden="true"><div class="fx-bloom"></div><div class="fx-stage"><div class="fx-world">
  <svg class="fx-wires" viewBox="0 0 1452 817" width="1452" height="817" fill="none">
   <g class="base"><path d="M391 274.6H420C433 274.6 439.5 281 439.5 294V415"/><path d="M391 415H479"/><path d="M391 557H420C433 557 439.5 550.5 439.5 537.5V415"/>
   <path d="M702.6 415H763"/><path d="M763 415V278.5C763 255 769.5 243.4 782.5 243.4H802"/><path d="M763 415V561C763 580.5 769.5 590.3 782.5 590.3H802"/>
   <path d="M1084.5 243.4H1096C1104 243.4 1108 250.5 1108 265V568.8C1108 583 1101 590.3 1086.7 590.3"/><path d="M1084.5 416.8H1169"/></g>
   <g class="pulse"><path pathLength="100" style="--t:0s" d="M391 274.6H420C433 274.6 439.5 281 439.5 294V415H479"/><path pathLength="100" style="--t:.18s" d="M391 415H479"/><path pathLength="100" style="--t:.36s" d="M391 557H420C433 557 439.5 550.5 439.5 537.5V415H479"/>
   <path pathLength="100" style="--t:1.5s" d="M702.6 415H763V278.5C763 255 769.5 243.4 782.5 243.4H802"/><path pathLength="100" style="--t:1.65s" d="M702.6 415H802"/><path pathLength="100" style="--t:1.8s" d="M702.6 415H763V561C763 580.5 769.5 590.3 782.5 590.3H802"/>
   <path pathLength="100" style="--t:3s" d="M1084.5 243.4H1096C1104 243.4 1108 250.5 1108 265V416.8H1169"/><path pathLength="100" style="--t:3.15s" d="M1084.5 416.8H1169"/><path pathLength="100" style="--t:3.3s" d="M1086.7 590.3C1101 590.3 1108 583 1108 568.8V416.8H1169"/></g>
   <g class="nodes"><circle cx="439.5" cy="415" r="17"/><circle cx="763" cy="415" r="17"/><circle cx="1108" cy="416.8" r="17"/><circle class="d" cx="439.5" cy="415" r="4.5"/><circle class="d" cx="763" cy="415" r="4.5"/><circle class="d" cx="1108" cy="416.8" r="4.5"/></g>
  </svg>
  ${inp(221,'Order confirmation','PDF',.1)}${inp(362,'Purchase order','DOC',.2)}${inp(503,'Past orders','XLS',.3)}
  <div class="fx-c fx-ag" style="left:479px;top:244px;--d:.45s"><div class="fx-halo"></div><div class="fx-star">${FX_STAR}</div><b>Agentic<br>Procurement</b><em>Parsing, comparing and<br>assessing risk</em></div>
  ${chk(183,'Price and terms','Matched',1,.6)}${chk(355,'Quantity and dates','Matched',1,.7)}${chk(528,'Delivery and logistics','Needs review',0,.8)}
  <div class="fx-c fx-dc" style="left:1169px;top:289px;--d:.95s"><i class="fx-av"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="8.5" r="4"/><path d="M4.5 20c.8-4 3.8-6 7.5-6s6.7 2 7.5 6"/></svg></i><b>Human’s decision</b><span class="fx-acc">Accept</span><span class="fx-rej">Reject</span></div>
 </div></div></div>`
}
function fitScene(){const el=document.querySelector('.l2art .fx-stage');if(!el)return;const a=el.parentElement.getBoundingClientRect();const s=Math.min(a.width/1480,a.height/900);el.style.setProperty('--s',s.toFixed(4))}
addEventListener('resize',()=>fitScene())

function login(){
  const p=PEOPLE.ops
  return `<div class="login2"><div class="l2form"><div class="l2top">${LOGO(34)}</div>
   <form class="l2in" onsubmit="return false">
    <div class="l2k r1">Supplier order assistant</div>
    <h1 class="l2h r2">Sign in</h1>
    <p class="l2p r3">Enter your credentials to review order confirmations.</p>
    <label class="l2l r4" for="em">Email address</label><input id="em" class="l2i r4" value="${p.mail}" readonly autocomplete="off">
    <label class="l2l r5" for="pw">Password</label><input id="pw" class="l2i r5" type="password" value="prototype" readonly>
    <button type="button" class="l2b r6" data-a="login"><span>Sign in as ${p.n.split(' ')[0]}</span><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h12M11 5l5 5-5 5"/></svg></button>
   </form></div>
  <div class="l2art">${flowScene()}<div class="l2shade"></div>
   <div class="l2cap"><div class="l2q">Every confirmation, read and compared before you open it.</div>
    <div class="l2steps"><span><b>1</b>Read</span><i></i><span><b>2</b>Compare</span><i></i><span><b>3</b>Decide</span></div></div></div></div>`}

/* ---------- worklists ---------- */
function toolbar(views){
  const filtered=!Object.values(S.fStatus).every(Boolean)
  return `<div style="display:flex;justify-content:space-between;align-items:center;margin-top:24px;position:relative"><div class="tabsv" role="tablist">${views.map(x=>`<button role="tab" aria-selected="${S.view2===x[0]}" class="${S.view2===x[0]?'on':''}" data-a="view2" data-v="${x[0]}">${x[0]} <em>${x[1]}</em></button>`).join('')}</div>
  <div style="display:flex;gap:8px;align-items:center"><label class="input" style="width:290px">${I.search}<input data-a="q" value="${S.q}" placeholder="Search supplier, PO or document" style="border:0;outline:0;flex:1;background:none"></label><button class="btn btn-s" data-a="filt" aria-haspopup="true" aria-expanded="${S.filt}">${I.filter}Filter${filtered?` <span class="fcount">${Object.values(S.fStatus).filter(v=>!v).length}</span>`:''}</button></div>
  ${S.filt?`<div class="pop" style="right:0;top:46px"><div class="t-sub" style="margin-bottom:6px">Status</div>${Object.keys(S.fStatus).map(k=>`<label class="check"><input type="checkbox" data-a="fst" data-k="${k}" ${S.fStatus[k]?'checked':''}>${k}</label>`).join('')}<div class="pf"><button class="link" data-a="fclear" ${filtered?'':'disabled style="color:var(--ink-4);text-decoration:none"'}>Clear</button><button class="btn btn-p btn-sm" data-a="filt">Done</button></div></div>`:''}</div>`}
const empty=(n)=>`<tr><td colspan="${n}" style="padding:44px;text-align:center"><div class="t-sub">No confirmations match</div><div class="t-small" style="margin-top:4px">Clear the search or the filter to see them all.</div><button class="btn btn-s btn-sm" style="margin-top:12px" data-a="clearf">Clear</button></td></tr>`
function worklist(){
  const r=role(),o=O(),[st,sc]=stageInfo()
  if(r==='admin')return admin()
  if(r==='ops'){
    const val=o.stage!=='read'
    let rows=[['4994546957','1505899','Helios Components AG','142,800','08.04.26 14:04',87,val?'Validated':'New',true],...OPS_OTHERS.map(x=>[...x,false])]
    const tv=rows.filter(x=>x[6]==='New').length,cnt={All:rows.length,'To validate':tv,Validated:rows.filter(x=>x[6]==='Validated').length,Processed:1}
    const map={'To validate':'New',Validated:'Validated',Processed:'Processed'}
    if(map[S.view2])rows=rows.filter(x=>x[6]===map[S.view2])
    if(S.q)rows=rows.filter(x=>x.join(' ').toLowerCase().includes(S.q.toLowerCase()))
    return `<div class="wrap fade" style="padding-top:32px;padding-bottom:120px"><div class="t-page">My worklist</div><div class="muted" style="margin-top:6px">${tv} confirmation${tv===1?' needs':'s need'} your validation before buyers can review ${tv===1?'it':'them'}. Amber and red values were read with less certainty.</div>
    ${toolbar(Object.entries(cnt))}
    <div class="card" style="overflow:hidden;margin-top:14px"><table><tr><th>Supplier</th><th>PO</th><th>Document</th><th class="r">Value (EUR)</th><th>Received</th><th>Status</th><th>Confidence</th><th></th></tr>
    ${rows.length?rows.map(x=>`<tr class="${x[7]?'click':'other'}" ${x[7]?'data-a="open"':''}><td class="${x[7]?'b':''}">${x[2]}</td><td class="idc">${x[0]}</td><td class="idc">${x[1]}</td><td class="r num">${x[3]}</td><td class="nw">${x[4]}</td><td>${x[6]==='New'?'<span class="st new"><i></i>To validate</span>':x[6]==='Validated'?'<span class="st ok"><i></i>Validated</span>':'<span class="st off"><i></i>Processed</span>'}</td><td>${cdot(x[5])}</td><td class="r">${x[7]?`<span class="link">${val?'View':'Validate'}</span>`:'<span class="muted">View</span>'}</td></tr>`).join(''):empty(8)}</table></div></div>`}
  const others=OTHERS.filter((x,i)=>r==='buyer'||[0,2,3].includes(i))
  const all=[{me:true,risk:o.ver===2?'Medium':'High',status:'In review'},...others.map(x=>({x,risk:x[6],status:x[7]}))]
  const cnt=(k)=>all.filter(a=>k==='All'||a.risk===k).length
  let list=all.filter(a=>S.view2==='All'||a.risk===S.view2).filter(a=>S.fStatus[a.status]!==false)
  if(S.q)list=list.filter(a=>(a.me?'helios components ag 4994546957 1505899':a.x.join(' ').toLowerCase()).includes(S.q.toLowerCase()))
  const mine=o.diffs.filter(d=>d.own===r).length
  const head=r==='gr'?(o.stage==='read'?'Nothing to decide yet. You see only quantity and delivery changes.':`${mine} difference${mine===1?'':'s'} on the Helios Components order need your decision. You see only quantity and delivery changes.`):(o.stage==='read'?`${others.filter(x=>x[7]==='In review').length} confirmations have differences to decide, highest risk first. One more is being validated.`:`${others.filter(x=>x[7]==='In review').length+1} confirmations have differences to decide, highest risk first.`)
  return `<div class="wrap fade" style="padding-top:32px;padding-bottom:120px"><div class="t-page">My worklist</div><div class="muted" style="margin-top:6px">${head}</div>
  ${toolbar(['All','High','Medium','Low'].map(k=>[k,cnt(k)]))}
  <div class="card" style="overflow:hidden;margin-top:14px"><table><tr><th>Supplier</th><th>PO</th><th>Document</th><th class="r">Value (EUR)</th><th>Received</th><th>Differences</th><th>Risk</th><th>Status</th><th></th></tr>
  ${list.length?list.map(a=>a.me?`<tr class="click ${S.flash==='row'?'flash':''}" data-a="open"><td class="b">Helios Components AG</td><td class="idc">4994546957</td><td class="idc">1505899${o.ver===2?'/2':''}</td><td class="r num">142,800</td><td class="nw">${o.ver===2?'Today':'08.04.26'}</td><td>${o.stage==='read'?'<span class="muted">Waiting for validation</span>':`${o.diffs.length} differences${r==='gr'?` · <b>${mine} yours</b>`:''}`}</td><td>${chip(a.risk)}</td><td><span class="st ${sc}"><i></i>${st}</span></td><td class="r"><span class="link">${o.stage==='read'?'View':'Review'}</span></td></tr>`
   :`<tr class="other"><td>${a.x[2]}</td><td class="idc">${a.x[0]}</td><td class="idc">${a.x[1]}</td><td class="r num">${a.x[3]}</td><td>${a.x[4]}</td><td>${a.x[5]}</td><td>${chip(a.x[6])}</td><td><span class="st ${a.x[7]==='Resolved'?'ok':'wip'}"><i></i>${a.x[7]}</span></td><td class="r"><span class="muted">Review</span></td></tr>`).join(''):empty(9)}</table></div>
  <div class="t-small" style="margin-top:10px">In this prototype, Helios Components AG is the order to open.</div></div>`}

/* ---------- order ---------- */
function order(){
  const r=role(),o=O(),[st,sc]=stageInfo()
  const tabs=r==='ops'?['Extraction','Activity']:['Overview','Differences','Extraction','Activity']
  if(!S.tab||!tabs.includes(S.tab))S.tab=tabs[0]
  let act=''
  if(r==='ops'&&o.stage==='read'&&!o.editing)act=`<button class="btn btn-s" data-a="edit">Edit</button><button class="btn btn-p" data-a="validate">${I.check}Confirm validation</button>`
  if(r==='buyer'&&o.saved.buyer&&o.saved.gr&&!o.sent)act=`<button class="btn btn-p" data-a="reply">${I.send}Review the reply</button>`
  if(r==='buyer'&&o.sent&&o.ver===1)act=`<button class="btn btn-s" data-a="revise">${SP}Simulate the supplier’s revision</button>`
  if(r==='buyer'&&o.sent&&o.ver===2&&!o.closed)act=`<button class="btn btn-p" data-a="close">Close order</button>`
  const id='1505899'+(o.ver===2?'/2':''),mine=o.diffs.filter(d=>d.own===r).length
  return `<div class="head"><div class="wrap" style="padding-top:20px"><div class="crumb"><button data-a="home">My worklist</button> &nbsp;/&nbsp; Helios Components AG</div>
   <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-top:10px"><div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><span class="t-page">Order confirmation ${id}</span>${chip(o.ver===2?'Medium':'High')}<span class="st ${sc}"><i></i>${st}</span></div><div style="display:flex;gap:8px">${act}</div></div>
   <div class="meta"><span>Helios Components AG</span><span>PO 4994546957</span><span>€164,865</span><span>Received ${o.ver===2?'today':'8 Apr 2026'}</span><span>Version ${o.ver}</span>${r==='ops'?`<span style="display:flex;align-items:center;gap:6px">${SP} Read with 87% confidence</span>`:''}</div>
   <div class="ptabs" role="tablist">${tabs.map(t=>`<button role="tab" aria-selected="${t===S.tab}" class="${t===S.tab?'on':''}" data-a="tab" data-t="${t}">${t}${t==='Differences'&&o.stage!=='read'?` <span class="cnt">${r==='gr'?mine+' yours':o.diffs.length}</span>`:''}</button>`).join('')}</div></div></div>
  <div class="fade">${S.tab==='Overview'?overview():S.tab==='Differences'?differences():S.tab==='Extraction'?extraction():activity()}</div>`}
const gate=()=>`<div class="card" style="padding:18px 20px;display:flex;align-items:center;gap:14px;margin-bottom:16px"><span class="chip c-p">Gate 1</span><div style="flex:1"><div class="t-sub">Waiting for operations to validate the reading</div><div class="t-small">Nothing is compared or routed until a person confirms what the agent read.</div></div><button class="btn btn-s btn-sm" data-a="switch" data-r="ops">Switch to David</button></div>`

function overview(){
  const o=O(),r=role(),v1=o.ver===1
  if(o.stage==='read')return `<div class="wrap" style="padding-top:24px;padding-bottom:120px">${gate()}</div>`
  const hi=o.diffs.filter(d=>d.sev==='High').length,me=o.diffs.filter(d=>d.sev==='Medium').length,lo=o.diffs.filter(d=>d.sev==='Low').length
  const tiles=r==='gr'?[['Yours to decide','2','Quantity and delivery'],['Shortfall','500 units','Line 1002'],['Stock on hand','620 units','Covers the shortfall'],['Delivery','40 days late','Line 1004'],['Production impact','2 orders','Start from Jun 10'],['Agent suggests','Your call','Depends on the store']]
   :v1?[['Differences',String(o.diffs.length),`${hi} high · ${me} medium · ${lo} low`],['Price exposure','+€22,065','Overpaid if approved'],['Payment terms','+15 days','Needs finance approval'],['Delivery','40 days late','Line 1004'],['Order risk','High','From the most severe difference'],['Agent suggests','Reject 3','Accept 2; two are Rajan’s']]
   :[['Differences','2','1 high · 1 medium'],['Price exposure','+€22,065','Unchanged from version 1'],['Payment terms','+5 days','Within your tolerance'],['Delivery','On time','Dates now match'],['Order risk','Medium','From the unit price'],['Agent suggests','Escalate','The unit price']]
  const steps=[['Received',1],['Read',1],['Validated',1],['Compared',1],['Buyer decides',o.saved.buyer],['Recipient decides',o.saved.gr],['Reply sent',o.sent],['Closed',o.closed]],nowIdx=steps.findIndex(s=>!s[1])
  const acts=r==='gr'?[['Decide the shortfall on line 1002','620 in stock covers the 500 short this month','Now'],['Decide the delivery on line 1004','Two production orders start before Jul 14','Now']]:v1?[['Reject the unit price on line 1001','€22,065 overpaid if approved','Now'],['Reject net 45, or send it to finance','Beyond your 5-day tolerance','Now'],['Accept the €65 freight charge','Usual range for this route','Today'],['Quantity and delivery are with Rajan','Routed to him automatically','Waiting']]:[['Accept net 35','Within your tolerance','Now'],['Escalate the unit price','Rejected once, unchanged in version 2','Now']]
  const red=(v)=>v==='High'||v.startsWith('+€')||v==='40 days late'
  return `<div class="wrap" style="padding-top:24px;padding-bottom:120px;display:flex;flex-direction:column;gap:18px">
  <div class="card"><div class="ch"><div class="t-sec" style="display:flex;gap:8px;align-items:center">${SP}What the agent found</div><span class="t-small">Compared with PO 4994546957</span></div><div class="tiles">${tiles.map((t,i)=>`<div class="tile"><div class="t-lab">${t[0]}</div><div class="v" style="${red(t[1])?'color:var(--high-ink)':i===5?'color:var(--primary-ink)':''}">${t[1]}</div><div class="s">${t[2]}</div></div>`).join('')}</div></div>
  <div style="display:grid;grid-template-columns:1.15fr 1fr;gap:18px">
   <div class="card" style="overflow:hidden"><div class="ch"><div class="t-sec">PO against the confirmation</div><span class="t-small">Matched in the ERP</span></div><table><tr><th>Field</th><th>Purchase order</th><th>Confirmation</th><th>Status</th></tr>
    ${[['Unit price, line 1001','€15.83','€25.03','High'],['Total value','€142,800','€164,865','High'],['Payment terms','Net 30',v1?'Net 45':'Net 35',v1?'High':'Medium'],['Delivery, line 1004','Jun 4',v1?'Jul 14':'Jun 4',v1?'High':'ok'],['Quantity, line 1002','2,500',v1?'2,000':'2,500',v1?'Medium':'ok'],['Incoterms','EXW','EXW','ok'],['Currency','EUR','EUR','ok']].map(x=>`<tr><td>${x[0]}</td><td class="num">${x[1]}</td><td class="num ${x[3]==='ok'?'':'b'}">${x[2]}</td><td>${x[3]==='ok'?'<span class="st ok"><i></i>Matches</span>':chip(x[3])}</td></tr>`).join('')}</table></div>
   <div class="card" style="padding:0 20px 20px"><div class="ch" style="padding:16px 0"><div class="t-sec">Where it stands</div></div>
    <div class="steps">${steps.map((s,i)=>`<div class="stp ${s[1]?'done':i===nowIdx?'now':''}"><b>${i+1}</b>${s[0]}</div>`).join('')}</div>
    <div class="t-sub" style="margin-top:22px">Who decides</div>
    <div style="margin-top:6px">${['buyer','gr'].map(x=>{const n=o.diffs.filter(d=>d.own===x).length;return `<div class="who">${avatar(x,'sm')}<span class="n">${PEOPLE[x].n} <span class="t-small">· ${PEOPLE[x].r.toLowerCase()}</span></span><span class="t-small">${o.saved[x]?'Done':n?`${n} to decide`:'Nothing to decide'}</span></div>`}).join('')}</div>
    <div class="t-small" style="margin-top:12px;display:flex;gap:6px;align-items:center">${SP} Read with 87% confidence${(()=>{const n=Object.keys(o.edited).length+Object.keys(o.ledited).length;return n?`; ${n} value${n>1?'s':''} corrected`:''})()}. Validated by David Paul.</div></div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px">
   <div class="card" style="padding:0 20px 20px"><div class="ch" style="padding:16px 0"><div class="t-sec">How the agent reasoned</div><span class="t-small">Each step traceable to the source</span></div><div style="display:grid;gap:10px">
    <div class="trace"><div class="t-sub">Unit price, from the German column “PREIS”</div><dl><dt>PO</dt><dd>€15.83</dd><dt>Confirmation</dt><dd style="color:var(--high-ink);font-weight:500">€25.03, up 58%</dd><dt>History</dt><dd>One agreed price change in 24 months, +4.2%</dd></dl></div>
    <div class="trace"><div class="t-sub">Payment terms, from “${v1?'45':'35'} Tage netto”</div><dl><dt>Source</dt><dd>Terms section, page 1, in German</dd><dt>Read as</dt><dd>Net ${v1?'45':'35'} days, 99% sure</dd><dt>Policy</dt><dd>${v1?'More than 5 extra days needs finance':'Within the buyer’s tolerance'}</dd></dl></div>
    <div class="trace"><div class="t-sub">Description, “Steuerungsmodul Rev.B”</div><dl><dt>Match</dt><dd>Same part number, German name</dd><dt>Verdict</dt><dd>Not a real difference, low severity</dd></dl></div></div></div>
   <div class="card" style="padding:0 20px 18px"><div class="ch" style="padding:16px 0"><div class="t-sec">Suggested next actions</div><span class="t-small">For you, in order</span></div>
    ${acts.map((a,i)=>`<div class="act"><span class="n">${i+1}</span><div style="flex:1"><div style="font-weight:500">${a[0]}</div><div class="t-small">${a[1]}</div></div><span class="chip ${a[2]==='Now'?'c-high':a[2]==='Waiting'?'c-n':'c-med'}">${a[2]}</span></div>`).join('')}
    <div style="padding-top:14px"><button class="btn btn-p" data-a="tab" data-t="Differences">Decide the differences</button></div></div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:18px">
   <div class="card" style="padding:0 20px 12px"><div class="ch" style="padding:16px 0"><div class="t-sec">Supplier</div></div><ul class="li"><li><span>Helios Components AG</span><span>294730</span></li><li><span>Contract</span><span>Active to Dec 2026</span></li><li><span>On-time delivery</span><span>84%</span></li><li><span>Price changes this year</span><span>2 of 6 orders</span></li><li><span>Price escalation clause</span><span>None</span></li></ul></div>
   <div class="card" style="padding:0 20px 12px"><div class="ch" style="padding:16px 0"><div class="t-sec">Supply impact</div></div><ul class="li"><li><span>SKU-4410-A in stock</span><span>620 units</span></li><li><span>Shortfall on line 1002</span><span>${v1?'500 units':'None'}</span></li><li><span>Orders that need line 1004</span><span>2, from Jun 10</span></li><li><span>Other suppliers for line 1004</span><span>2 qualified</span></li></ul></div>
   <div class="card" style="padding:0 20px 12px"><div class="ch" style="padding:16px 0"><div class="t-sec">Documents</div></div><ul class="li"><li><span>Order confirmation, PDF</span><span class="st ok"><i></i>Read</span></li><li><span>Terms and conditions, PDF</span><span class="st ok"><i></i>Read</span></li><li><span>Quality certificate</span><span class="st ok"><i></i>On file</span></li><li><span>Delivery schedule</span><span class="st bad"><i></i>Missing</span></li></ul></div>
  </div>
  <div class="card" style="padding:0 20px 18px"><div class="ch" style="padding:16px 0"><div class="t-sec" style="display:flex;gap:8px;align-items:center">${SP}Ask the agent about this order</div></div>
   ${S.chat.slice(-6).map((m,mi,arr)=>`<div class="feed ${S.fx.chat&&mi>=arr.length-1?'newmsg':''}">${m.me?avatar(role(),'sm'):'<span class="av sm ag">✦</span>'}<div><div class="${m.me?'b':'ag-t'}" style="font-size:13px">${m.me?PEOPLE[role()].n:'Agent'}</div><div style="margin-top:2px">${m.t}</div></div></div>`).join('')}${S.typing?`<div class="feed newmsg"><span class="av sm ag">✦</span><div><div class="ag-t" style="font-size:13px">Agent</div><div class="typing" aria-label="The agent is answering"><i></i><i></i><i></i></div></div></div>`:''}
   <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:${S.chat.length||S.typing?12:0}px">${SUGG.map(s=>`<button class="chip c-p" style="height:30px;padding:0 12px" data-a="sugg" data-q="${s}">${s}</button>`).join('')}</div>
   <form data-a="chatform" style="display:flex;gap:8px;margin-top:12px"><input class="input" name="q" placeholder="Ask about price history, terms, stock or delivery" autocomplete="off"><button class="btn btn-p">Ask</button></form></div>
  </div>`}

/* ---------- differences ---------- */
function differences(){
  const o=O(),r=role()
  if(o.stage==='read')return `<div class="wrap" style="padding-top:24px;padding-bottom:120px">${gate()}</div>`
  const saved=o.saved[r],myDone=allDone(r)
  const row=(d)=>{const own=d.own===r,lock=o.saved[d.own]||o.sent,who=PEOPLE[d.own].n
    let cell
    if(lock&&d.dec)cell=`<span class="st ${d.dec==='accept'?'ok':'bad'}"><i></i>${d.dec==='accept'?'Accepted':'Rejected'}</span><div class="done-by">by ${who}</div>`
    else if(!own)cell=`<span class="st off"><i></i>Open</span><div class="done-by">With ${who}</div>`
    else cell=`<div class="dec" role="group" aria-label="Decision for ${d.f}"><button class="acc ${d.dec==='accept'?'on':''} ${S.fx.dec===d.id+'accept'?'pop':''}" aria-pressed="${d.dec==='accept'}" data-a="dec" data-id="${d.id}" data-v="accept">${d.dec==='accept'?I.check:''}Accept</button><button class="rej ${d.dec==='reject'?'on':''} ${S.fx.dec===d.id+'reject'?'pop':''}" aria-pressed="${d.dec==='reject'}" data-a="dec" data-id="${d.id}" data-v="reject">${d.dec==='reject'?I.xs:''}Reject</button></div>${d.sug&&S.prefs.sugg?`<div class="sug ${d.dec&&d.dec!==d.sug?'diff':''}">${d.dec&&d.dec!==d.sug?I.warn:SP} Agent suggests ${d.sug}</div>`:`<div class="sug">Your judgement</div>`}`
    return `<tr class="${own?'':'other'} ${S.fx.row===d.id?'rowflash':''}"><td style="width:180px;font-weight:${own?500:400}">${d.f}</td><td style="width:200px"><div class="num"><span style="color:var(--ink-3);text-decoration:line-through">${d.po}</span> → <span style="font-weight:${own?600:400}">${d.oc}</span></div><div class="t-small">${d.d}</div></td><td style="width:100px">${chip(d.sev)}</td><td><div style="display:flex;gap:8px;line-height:1.4;color:${own?'var(--ink-2)':'inherit'}">${SP}<span>${d.why}</span></div></td><td style="width:200px">${cell}</td></tr>`}
  const groups=['Order','Line items'].map(g=>{const ds=o.diffs.filter(d=>d.g===g);return ds.length?`<tr class="grp"><td colspan="5">${g}</td></tr>${ds.map(row).join('')}`:''}).join('')
  const rec=recFor(r),n=(x)=>o.diffs.filter(d=>d.own===x).length,dn=(x)=>o.diffs.filter(d=>d.own===x&&decided(d)).length
  return `<div class="wrap" style="padding-top:24px;padding-bottom:140px"><div class="grid2"><div>
   <div class="card" style="overflow:hidden"><div class="ch"><div class="t-sec">Differences from the purchase order</div><span class="t-small">${n(r)?`${n(r)} of ${o.diffs.length} are yours to decide`:''}</span></div>
   <table><tr><th>Field</th><th>Purchase order → Confirmation</th><th>Severity</th><th>Agent’s reasoning</th><th>Decision</th></tr>${groups}</table></div>
   ${n(r)&&!saved&&!o.sent?`<div class="actionbar"><span style="flex:1"><b>${dn(r)} of ${n(r)}</b> <span class="muted">decided</span></span>${r==='buyer'&&S.prefs.sugg?`<button class="btn btn-g" data-a="acceptsug">${SP}Apply the agent’s suggestions</button>`:''}<button class="btn btn-p" data-a="savedec" ${myDone?'':'disabled'}>${r==='gr'?'Submit decisions':'Save decisions'}</button></div>`:''}
  </div>
  <div class="rail"><div class="card rec"><div class="t-lab" style="display:flex;gap:7px;align-items:center">${SP}Agent recommendation</div><div class="say">${rec.say}</div><div class="why">${rec.why}</div>
    <div class="next"><div class="t-lab">Next</div><div style="margin-top:6px;font-weight:600">${rec.next[0]}</div><div class="t-small" style="margin-top:2px">${rec.next[1]}</div>${rec.btn||''}</div></div>
   <div class="card" style="padding:16px 20px"><div class="t-sub">Who decides</div><div style="margin-top:6px">${['buyer','gr'].filter(x=>n(x)).map(x=>`<div class="who">${avatar(x,'sm')}<span class="n">${PEOPLE[x].n}<div class="t-small">${PEOPLE[x].r}</div></span><span class="t-small num">${o.saved[x]?'Done':`${dn(x)} of ${n(x)}`}</span><span class="prog"><i style="width:${o.saved[x]?100:n(x)?dn(x)/n(x)*100:0}%;${o.saved[x]?'background:var(--low)':''}"></i></span></div>`).join('')}</div></div>
  </div></div></div>`}
function recFor(r){
  const o=O()
  if(o.closed)return{say:'Order closed.',why:'Every decision, the replies and both versions are in Activity.',next:['Nothing left to do','The record stays for audit.']}
  if(r==='gr'){
    if(o.saved.gr)return{say:'Your decisions are submitted.',why:'Adrian replies to the supplier once his are in too.',next:['Nothing left for you','You will see the revision if the supplier changes your lines.']}
    return{say:'Two differences are yours: quantity and delivery date.',why:'The buyer decides the commercial ones. These depend on what the store needs.',next:['Decide quantity and delivery','620 in stock covers the shortfall. Line 1004 is six weeks late.']}}
  if(o.ver===2){
    if(o.sent)return{say:'Reply sent on version 2.',why:'Net 35 accepted, the unit price escalated.',next:['Close the order','Or keep it open for the supplier’s answer on price.']}
    return{say:'Accept net 35. Escalate the unit price.',why:'Version 2 moved the terms within your tolerance, but line 1001 still carries the 58% rise.',next:o.saved.buyer?['Review the reply','Drafted from your decisions.']:['Decide the revised differences','Then the agent drafts the reply again.'],btn:o.saved.buyer?`<button class="btn btn-p btn-sm" style="margin-top:12px" data-a="reply">${I.send}Review the reply</button>`:''}}
  if(o.sent)return{say:'Sent to the supplier.',why:'The agent is watching the mailbox for a revised confirmation.',next:['All set for now','Use “Simulate the supplier’s revision” to see what happens next.']}
  if(o.saved.buyer&&o.saved.gr)return{say:'Every decision is in. The reply is drafted.',why:'It lists what was rejected and why, with the differences attached.',next:['Review the reply and send it','Nothing leaves without you.'],btn:`<button class="btn btn-p btn-sm" style="margin-top:12px" data-a="reply">${I.send}Review the reply</button>`}
  if(o.saved.buyer)return{say:'Your decisions are saved.',why:'Quantity and delivery are with Rajan.',next:['Waiting for Rajan','Switch to Rajan from the profile menu to decide them.'],btn:`<button class="btn btn-s btn-sm" style="margin-top:12px" data-a="switch" data-r="gr">Switch to Rajan</button>`}
  return{say:'Reject the price and the longer payment terms. Accept the freight charge and the description.',why:'The unit price rose 58% on line 1001, which drives the €22,065 increase. Net 45 needs finance approval.',next:['Decide your five differences','Quantity and delivery go to Rajan.']}}

/* ---------- extraction ---------- */
function extraction(){
  const o=O(),ed=o.editing,can=role()==='ops'&&o.stage==='read'
  return `<div class="split"><div style="padding:24px 32px 140px">
   <div class="card"><div class="ch"><div><div class="t-sec">Header</div><div class="t-small" style="margin-top:2px">${o.stage==='read'?'What the agent read. Check the amber and red values against the document.':'Validated by David Paul.'}</div></div>${ed?'<span class="chip c-p">Editing</span>':''}</div>
    <div class="fields">${FIELDS.map(f=>{const v=o.fields[f[0]]
     return `<div class="fl"><div class="top2"><label class="t-lab" for="f-${f[0]}">${f[1]}</label>${o.edited[f[0]]?'<span class="cdot" style="color:var(--primary-ink)"><i style="background:var(--primary)"></i>Corrected</span>':cdot(f[3])}</div>
     ${ed?`<input id="f-${f[0]}" class="input ${o.edited[f[0]]?'changed':''}" data-f="${f[0]}" value="${v}">`:`<div class="v">${v}</div>`}</div>`}).join('')}</div></div>
   <div class="card" style="overflow:hidden;margin-top:18px"><div class="ch"><div><div class="t-sec">Line items</div><div class="t-small" style="margin-top:2px">${ed?'Edit any value in place. Material numbers come from the purchase order.':'4 lines, matched to the purchase order by material number.'}</div></div>${ed?'<span class="chip c-p">Editing</span>':''}</div><table><tr><th>Line</th><th>Material</th><th>Description</th><th class="r">Quantity</th><th class="r">Unit price (EUR)</th><th>Delivery</th><th class="r">Confidence</th></tr>${o.lines.map((l,i)=>{const cf=[96,94,97,71][i],cell=(c,w,al)=>ed?`<input class="input ${o.ledited[i+':'+c]?'changed':''}" style="height:34px;width:${w}px;${al?'text-align:right;':''}" data-l="${i}:${c}" value="${l[c]}" aria-label="Line ${l[0]} ${['','','description','quantity','unit price','delivery'][c]}">`:`<span class="${al?'num':''}">${l[c]}</span>`
     return `<tr><td class="idc">${l[0]}</td><td class="idc nw">${l[1]}</td><td>${cell(2,220)}</td><td class="r">${cell(3,90,1)}</td><td class="r">${cell(4,90,1)}</td><td>${cell(5,130)}</td><td class="r">${Object.keys(o.ledited).some(k=>k.startsWith(i+':'))?'<span class="cdot" style="color:var(--primary-ink)"><i style="background:var(--primary)"></i>Corrected</span>':cdot(cf)}</td></tr>`}).join('')}</table></div>
   ${ed?`<div class="actionbar"><span style="flex:1" class="muted">Changes to the header and line items are logged for audit. Try “GI15” to “GL15”, or the delivery on line 1004.</span><button class="btn btn-g" data-a="canceledit">Cancel</button><button class="btn btn-p" data-a="saveedit">Save changes</button></div>`:''}
  </div><div class="pdfpane"><div class="t-lab" style="margin-bottom:10px;display:flex;justify-content:space-between">Supplier’s document <span>Page 1 of 2</span></div>${pdf()}</div></div>`}
function pdf(){
  const ln=(w)=>`<div class="ln" style="width:${w}%"></div>`
  return `<div class="pdf"><div class="pbar"><span>HELIOS COMPONENTS AG</span><span style="font-weight:400;font-size:6.5px">Precision Electronic Components · Munich</span></div>
  <div style="display:flex;justify-content:space-between;margin-top:10px"><div style="width:40%">${ln(70)+ln(50)+ln(60)}</div><div style="text-align:right;font:700 10px Arial;color:#333">AUFTRAGSBESTÄTIGUNG<br><span style="font-weight:400;font-size:7px">Nr. 1505899 · Bestellung 4994546957</span></div></div>
  <div style="margin:10px 0;display:flex;gap:16px"><span>Zahlungsbedingungen: <span class="hl" style="color:#333">${O().ver===2?'35':'45'} Tage netto</span></span><span>Lieferung: <span class="hl" style="color:#333">voraussichtlich KW 13</span></span></div>
  <table><tr><th>Pos</th><th>Artikel-Nr.</th><th>Bezeichnung</th><th>Menge</th><th>PREIS (EUR)</th><th>Liefertermin</th></tr>${LINES.map(l=>`<tr><td>${l[0]}</td><td>${l[1]}</td><td>${l[2]}</td><td>${l[3].replace(',','.')}</td><td>${l[4].replace('.',',')}</td><td>${l[5]}</td></tr>`).join('')}</table>
  <div style="margin:12px 0 0 auto;width:50%"><div style="display:flex;justify-content:space-between;border-bottom:1px solid #ddd;padding:3px 0"><span>Nettobetrag</span><span>EUR 164.865,00</span></div><div style="display:flex;justify-content:space-between;border-bottom:1px solid #ddd;padding:3px 0"><span>Fracht</span><span>EUR 65,00</span></div></div>
  <div style="margin-top:14px;border:1px solid #ddd;padding:6px"><b style="color:#333">Hinweis:</b> Pos. 1002 Teillieferung, 2.000 Stück. ${ln(90)+ln(60)}</div>
  <div style="font:700 7.5px Arial;color:#333;margin:12px 0 4px">QUALITÄT UND KONFORMITÄT</div>${ln(92)+ln(70)+ln(85)+ln(55)}
  <div style="font:700 7.5px Arial;color:#333;margin:12px 0 4px">BESONDERE BEDINGUNGEN</div>${ln(88)+ln(76)+ln(90)+ln(48)+ln(80)}
  <div style="margin-top:14px">Wir freuen uns auf die weitere Zusammenarbeit.</div></div>`}

/* ---------- activity: a timeline grouped by day ---------- */
function activity(){
  const days=[...new Set(S.events.map(e=>e.d))],actor=(w)=>w==='agent'?'<span class="ag-t">Agent</span>':w==='sys'?'System':PEOPLE[w].n
  return `<div class="wrap" style="padding-top:24px;padding-bottom:120px"><div class="grid2"><div class="card"><div class="ch"><div class="t-sec">Timeline</div><span class="t-small">Newest first · ${S.events.length} entries</span></div><div class="tl">
   ${days.map((d,di)=>{const es=S.events.filter(e=>e.d===d);return `<div class="tl-day">${d}</div>${es.map((e,i)=>`<div class="tl-i ${di===days.length-1&&i===es.length-1?'last':''}"><span class="node">${node(e.who)}</span><div><div class="time">${e.t} · ${actor(e.who)}</div><div class="x">${e.x}</div></div></div>`).join('')}`}).join('')}</div></div>
  <div class="rail"><div class="card" style="padding:16px 20px"><div class="t-sub">On the record</div><div style="margin-top:6px">${['agent','ops','buyer','gr'].map(w=>{const c=S.events.filter(e=>e.who===w).length;return `<div class="who">${node(w,true)}<span class="n">${w==='agent'?'Agent':PEOPLE[w].n}</span><span class="t-small">${c} ${c===1?'entry':'entries'}</span></div>`}).join('')}</div></div></div></div></div>`}

/* ---------- admin ---------- */
function admin(){
  const row=(k,n)=>`<tr><td class="b">${n}</td><td>${S.conn[k]?'Emma Hudson':'–'}</td><td class="nw">${S.conn[k]?'26 Feb 2026, 07:52':'–'}</td><td>${S.conn[k]?'<span class="st ok"><i></i>Connected</span>':'<span class="st off"><i></i>Not connected</span>'}</td><td class="r"><button class="btn ${S.conn[k]?'btn-s':'btn-p'} btn-sm" data-a="conn" data-k="${k}">${S.conn[k]?'Disconnect':'Connect'}</button></td></tr>`
  const lv=[['assist','Assist','The agent recommends. People do the work.'],['guided','Guided','The agent prepares. People decide at three gates.'],['bounded','Bounded','Low risk, high confidence resolved inside policy. Not enabled yet.']]
  return `<div class="wrap fade" style="padding-top:32px;padding-bottom:120px;max-width:1040px;margin:0"><div class="t-page">Administration</div><div class="muted" style="margin-top:6px">Connect the systems the agent reads from, and set how far it may act.</div>
  <div class="card" style="overflow:hidden;margin-top:24px"><div class="ch"><div class="t-sec">Connections</div></div><table><tr><th>Connection</th><th>Changed by</th><th>Changed on</th><th>Status</th><th></th></tr>${row('mail','Microsoft Office 365 mailbox')}${row('erp','ERP system')}</table></div>
  <div class="card" style="margin-top:18px;padding:0 20px 20px"><div class="ch" style="padding:16px 0"><div class="t-sec" style="display:flex;gap:8px;align-items:center">${SP}Agent autonomy</div></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${lv.map(l=>`<button class="persona ${S.autonomy===l[0]?'on':''}" ${l[0]==='bounded'?'disabled style="opacity:.55;cursor:not-allowed"':`data-a="auto" data-k="${l[0]}"`}><span><span class="b" style="display:block">${l[1]}</span><span class="t-small">${l[2]}</span></span></button>`).join('')}</div></div>
  <div class="card" style="margin-top:18px;overflow:hidden"><div class="ch"><div class="t-sec">Routing</div><span class="t-small">Fixed rules, not model judgement</span></div><table><tr><th>Difference</th><th>Owner</th><th>Escalates to</th></tr><tr><td>Price, total value, additional costs</td><td>Buyer</td><td>Category lead, above 10%</td></tr><tr><td>Payment terms</td><td>Buyer</td><td>Finance, beyond 5 extra days</td></tr><tr><td>Quantity, delivery date</td><td>Goods recipient</td><td>Planner, when production depends on it</td></tr><tr><td>Description, units</td><td>Buyer</td><td>None</td></tr></table></div></div>`}

/* ---------- chat ---------- */
const SUGG=['Has Helios changed prices before?','Why is net 45 high risk?','Does stock cover the shortfall?']
function answer(q){q=q.toLowerCase()
 if(/price|history|before|helios/.test(q))return 'One agreed price change in 24 months: +4.2% in Oct 2025. This +58% on line 1001 was not agreed, and the contract has no price escalation clause.'
 if(/45|terms|net|finance/.test(q))return 'A buyer can approve up to 5 extra days. Net 45 is 15 days beyond net 30, so it needs finance approval, or a rejection.'
 if(/short|quantity|stock|500|cover/.test(q))return '620 units of SKU-4410-A are in stock, so the 500 short is covered this month. The next order would need to be raised earlier.'
 if(/deliver|date|late|1004/.test(q))return 'Line 1004 moves from Jun 4 to Jul 14. Two production orders need it from Jun 10. Two other qualified suppliers carry this part.'
 return 'I answer from this order’s documents, the PO and the supplier’s history. Ask about price, terms, stock or delivery.'}

/* ---------- dialogs ---------- */
function emailText(){const o=O(),d=o.diffs,rej=d.filter(x=>x.dec==='reject'),acc=d.filter(x=>x.dec==='accept')
 const nm=(x)=>x.f.replace(/^Line (\d+) · (.*)$/,(m,a,b)=>`${b.toLowerCase()} on line ${a}`).replace(/^([A-Z])/,c=>c.toLowerCase())
 const fr=S.tone==='Friendly'
 return `${fr?'Hi Michael,':'Dear Michael,'}\n\nThank you for the order confirmation for PO 4994546957${o.ver===2?' (version 2)':''}. We have reviewed it against the purchase order.${acc.length?`\n\nWe accept the ${acc.map(nm).join(', ')}.`:''}${rej.length?`\n\nWe cannot accept the ${rej.map(x=>`${nm(x)} (${x.oc}; agreed ${x.po})`).join(', ')}.`:''}\n\nPlease send an updated confirmation. The full list of differences is attached.\n\n${fr?'Thanks,':'Kind regards,'}\nAdrian Smith\nProcurement, Trident`}
function dialog(){const d=S.dialog,o=O();if(!d)return ''
 if(d==='validate'){const n=Object.keys(o.edited).length+Object.keys(o.ledited).length;return `<div class="scrim"><div class="dialog" role="dialog" aria-modal="true"><div class="dh">Confirm validation?</div><div class="db">${n?`${n} correction${n>1?'s are':' is'} saved and logged for audit.`:'You made no corrections.'} Once confirmed, the reading becomes the record. The agent then compares it with the purchase order and routes each difference to its owner.</div><div class="df"><button class="btn btn-g" data-a="close-d">Cancel</button><button class="btn btn-p" data-a="confirmval">Confirm validation</button></div></div></div>`}
 if(d==='save'){const r=role(),mine=o.diffs.filter(x=>x.own===r),over=mine.filter(x=>x.sug&&x.dec!==x.sug),acc=mine.filter(x=>x.dec==='accept').length,rej=mine.length-acc
  return `<div class="scrim"><div class="dialog" role="dialog" aria-modal="true" style="width:560px"><div class="dh">${over.length?`${over.length===1?'One decision differs':`${over.length} decisions differ`} from the agent’s suggestion`:`${r==='gr'?'Submit':'Save'} your decisions?`}</div><div class="db">
   ${over.length?`<div style="display:flex;flex-direction:column;gap:8px;margin:8px 0 14px">${over.map(x=>`<div style="display:flex;gap:10px;padding:12px 14px;border-radius:var(--r2);background:var(--med-t);color:var(--med-ink)">${I.warn}<div><b>${x.f}</b>: you chose to ${x.dec}; the agent suggested ${x.sug}.<div style="color:var(--ink-2);margin-top:2px;font-size:13px">${x.why}</div></div></div>`).join('')}</div>Are you sure? `:''}
   You are ${r==='gr'?'submitting':'saving'} <b>${acc} accepted</b> and <b>${rej} rejected</b>, recorded as decided by ${PEOPLE[r].n}.</div>
   <div class="df"><button class="btn btn-g" data-a="close-d">Go back</button><button class="btn btn-p" data-a="confirmsave">${over.length?'Yes, confirm':r==='gr'?'Submit':'Save'}</button></div></div></div>`}
 if(d==='settings')return `<div class="scrim"><div class="dialog" role="dialog" aria-modal="true"><div class="dh">Settings</div><div class="db" style="color:var(--ink)">
   ${[['sugg','Show the agent’s suggestion on each difference'],['email','Email me when a confirmation needs my decision']].map(x=>`<button style="display:flex;justify-content:space-between;align-items:center;gap:16px;width:100%;padding:14px 0;border-top:1px solid var(--line);text-align:left" role="switch" aria-checked="${S.prefs[x[0]]}" data-a="pref" data-k="${x[0]}">${x[1]}<span class="switch ${S.prefs[x[0]]?'on':''}"></span></button>`).join('')}
   <div class="srow">Language${sel('lang',S.prefs.lang,['English','Deutsch'],'setlang','inline')}</div><div class="srow">Time zone${sel('tz',S.prefs.tz,[{v:'Europe/Berlin',l:'Europe/Berlin',s:'CET, UTC+1'},{v:'Europe/London',l:'Europe/London',s:'GMT, UTC+0'},{v:'Asia/Kolkata',l:'Asia/Kolkata',s:'IST, UTC+5:30'}],'settz','inline')}</div></div><div class="df"><button class="btn btn-p" data-a="close-d">Done</button></div></div></div>`
 if(d==='reply')return `<div class="scrim"><div class="dialog" role="dialog" aria-modal="true" style="width:660px"><div class="dh" style="display:flex;justify-content:space-between;align-items:center">Email the supplier <button class="ic" data-a="close-d" aria-label="Close">${I.x}</button></div><div class="db" style="color:var(--ink)">
  <div style="display:grid;grid-template-columns:72px 1fr;gap:10px;align-items:center;margin-top:6px"><span class="t-lab">To</span><div class="input"><span class="chip c-n">Michael Purdy</span><span class="chip c-n">Helios Components SCM</span></div>
  <span class="t-lab">Subject</span><input class="input" value="Re: Order confirmation for PO 4994546957"><span class="t-lab">Tone</span>${sel('tone',S.tone,[{v:'Professional',l:'Professional',s:'Formal and to the point'},{v:'Friendly',l:'Friendly',s:'Warmer, same facts'}],'settone')}</div>
  <div class="t-lab" style="display:flex;gap:6px;align-items:center;margin:16px 0 6px">${SP}Drafted by the agent from the decisions. Edit as you like.</div><textarea class="input" rows="13">${emailText()}</textarea>
  <div style="display:flex;align-items:center;gap:10px;margin-top:10px"><span class="chip c-high">PDF</span><span>Differences, version ${o.ver}.pdf</span></div></div>
  <div class="df"><button class="btn btn-g" data-a="close-d">Cancel</button><button class="btn btn-p" data-a="send">${I.send}Send</button></div></div></div>`
 return ''}

/* The guide was removed: people move through the flow themselves, and switch user from the profile menu. */
function coach(){return ''}

/* ---------- render and events ---------- */
let PREV={}
function closeDlg(fn){const sc=document.querySelector('.scrim');if(sc&&!REDUCED){sc.classList.add('out');setTimeout(fn,170)}else fn()}
function countUp(el){const m=el.textContent.match(/^([^\d]*)(\d[\d,]*(?:\.\d+)?)(.*)$/);if(!m)return;const dec=(m[2].split('.')[1]||'').length,to=parseFloat(m[2].replace(/,/g,''));const t0=performance.now(),D=900
  const f=(n)=>dec?n.toFixed(dec):Math.round(n).toLocaleString('en-US')
  const step=(t)=>{const k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3);el.textContent=m[1]+f(to*e)+m[3];if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
function postRender(){
  const app=document.getElementById('app')
  const cur={view:S.view,tab:S.tab,user:S.user,v2:S.view2,menu:S.menu,bell:S.bell,help:S.help,filt:S.filt,dd:S.dd,dlg:S.dialog,toast:S.toast,ver:S.o.ver}
  const ck=(app.querySelector('.coach')||{dataset:{}}).dataset.k
  const enter=cur.view!==PREV.view||cur.tab!==PREV.tab||cur.user!==PREV.user||cur.ver!==PREV.ver
  const rows=enter||cur.v2!==PREV.v2
  const opened=(k)=>cur[k]&&cur[k]!==PREV[k]
  if(!REDUCED){
    if(enter){
      const tops=[...app.querySelectorAll('.head .wrap>*,.card,.actionbar,.rail>.card')].filter(c=>c.classList.contains('card')?!c.parentElement.closest('.card'):true)
      tops.forEach((el,i)=>{el.style.setProperty('--i',Math.min(i,12));el.classList.add('rise')})
      app.querySelectorAll('.fields .fl').forEach((el,i)=>{el.style.setProperty('--i',Math.min(i+4,16));el.classList.add('rise')})
      app.querySelectorAll('.stp').forEach((el,i)=>{el.style.setProperty('--i',i+3);el.classList.add('rise')})
    }
    if(rows&&(cur.view==='worklist'||cur.tab==='Differences'))app.querySelectorAll('table tr:not(:first-child)').forEach((el,i)=>{el.style.setProperty('--i',Math.min(i,10)+2);el.classList.add('rowin')})
    if(enter&&cur.tab==='Overview')app.querySelectorAll('.tile .v').forEach(countUp)
    if(enter&&cur.tab==='Extraction'){const pf=app.querySelector('.pdf');if(pf){const sc=document.createElement('i');sc.className='scan';pf.appendChild(sc)}app.querySelectorAll('.pdf .hl').forEach(h=>h.classList.add('hlin'))}
    if(opened('menu')||opened('bell')||opened('help'))app.querySelectorAll('.anc>.menu').forEach(m=>m.classList.add('in'))
    if(opened('dd'))app.querySelectorAll('.opts').forEach(m=>m.classList.add('in'))
    if(opened('filt'))app.querySelectorAll('.pop').forEach(m=>m.classList.add('in'))
    if(opened('dlg'))app.querySelectorAll('.scrim').forEach(m=>m.classList.add('in'))
    if(opened('toast'))app.querySelectorAll('.toast').forEach(m=>m.classList.add('in'))
    if(ck&&ck!==PREV.ck)app.querySelectorAll('.coach').forEach(m=>m.classList.add('in'))
  }
  const IND=window._ind||(window._ind={})
  ;[['.ptabs','ptabs'],['.tabsv','tabsv']].forEach(([sel,k])=>{const c=app.querySelector(sel);if(!c)return;const on=c.querySelector('button.on');if(!on)return
    let i=c.querySelector('.ind');if(!i){i=document.createElement('i');i.className='ind';c.prepend(i)}
    const l=on.offsetLeft,w=on.offsetWidth;i.style.left=l+'px';i.style.width=w+'px';i.style.height=sel==='.tabsv'?on.offsetHeight+'px':''
    const p=IND[k];if(p&&!REDUCED&&cur.view===PREV.view&&(p.l!==l||p.w!==w))i.animate([{left:p.l+'px',width:p.w+'px'},{left:l+'px',width:w+'px'}],{duration:420,easing:'cubic-bezier(.22,1,.36,1)'})
    IND[k]={l,w}})
  PREV={...cur,ck}
  if(DEMO)window.dispatchEvent(new Event('oc:rendered'))
}
function render(){
  const app=document.getElementById('app'),ae=document.activeElement
  const keep=ae&&(ae.name==='q'||ae.dataset.a==='q')?{k:ae.dataset.a==='q'?'search':'chat',pos:ae.selectionStart}:null
  const sy=window.scrollY
  app.innerHTML=S.view==='login'?login():shell(S.view==='worklist'?worklist():order());if(S.view==='login')fitScene()
  if(keep){const el=keep.k==='search'?app.querySelector('[data-a=q]'):app.querySelector('input[name=q]');if(el){el.focus();try{el.setSelectionRange(keep.pos,keep.pos)}catch(e){}}}
  postRender()
  S.fx={}
}
function ask(q){if(S.typing)return;S.chat.push({me:true,t:q});S.typing=true;S.fx={chat:1};render();setTimeout(()=>{S.chat.push({me:false,t:answer(q)});S.typing=false;S.fx={chat:1};render()},DEMO?900:760)}
function go(view){S.view=view;S.menu=S.bell=S.help=S.filt=false;render();window.scrollTo(0,0)}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-a]')
  if(!el){if(e.target.closest('.pop'))return;if(S.menu||S.bell||S.help||S.filt||S.dd){S.menu=S.bell=S.help=S.filt=false;S.dd=null;render()}return}
  if(S.dd&&!['dd','settone','setlang','settz'].includes(el.dataset.a)){S.dd=null}
  const a=el.dataset.a,o=O()
  if(['chatform','tone','q','fst'].includes(a))return
  const A={
   pick:()=>{S.picked=el.dataset.r;render()},
   dd:()=>{S.dd=S.dd===el.dataset.id?null:el.dataset.id;render()},
   settone:()=>{S.tone=el.dataset.v;S.dd=null;render()},
   setlang:()=>{S.prefs.lang=el.dataset.v;S.dd=null;render()},
   settz:()=>{S.prefs.tz=el.dataset.v;S.dd=null;render()},
   fclear:()=>{Object.keys(S.fStatus).forEach(k=>S.fStatus[k]=true);render()},
   login:()=>{S.picked='ops';S.user='ops';S.tab=null;S.view2='All';go('worklist')},
   home:()=>go('worklist'),
   open:()=>{S.tab=null;go('order')},
   tab:()=>{S.tab=el.dataset.t;S.view='order';S.menu=false;render();window.scrollTo(0,0)},
   menu:()=>{S.menu=!S.menu;S.bell=S.help=false;render()},
   bell:()=>{S.bell=!S.bell;S.menu=S.help=false;render()},
   help:()=>{S.help=!S.help;S.menu=S.bell=false;render()},
   settings:()=>{S.menu=false;S.dialog='settings';render()},
   pref:()=>{S.prefs[el.dataset.k]=!S.prefs[el.dataset.k];render()},
   filt:()=>{S.filt=!S.filt;render()},
   view2:()=>{S.view2=el.dataset.v;render()},
   clearf:()=>{S.q='';S.view2='All';Object.keys(S.fStatus).forEach(k=>S.fStatus[k]=true);render()},
   switch:()=>{S.picked=el.dataset.r;S.user=el.dataset.r;S.tab=null;S.view2='All';S.q='';go('worklist');toast(`Signed in as ${PEOPLE[S.user].n}`)},
   signout:()=>{S.user=null;go('login')},
   reset:()=>{S=fresh();render()},
   edit:()=>{o.editing=true;S.tab='Extraction';render();setTimeout(()=>{const f=document.querySelector('[data-f=terms]');f&&f.focus()},50)},
   canceledit:()=>{o.editing=false;render()},
   saveedit:()=>{document.querySelectorAll('[data-f]').forEach(i=>{const k=i.dataset.f;if(i.value!==o.fields[k]){log('ops',`Corrected ${FIELDS.find(f=>f[0]===k)[1].toLowerCase()}: <s style="color:var(--ink-3)">${o.fields[k]}</s> → ${i.value}.`);o.fields[k]=i.value;o.edited[k]=true}});document.querySelectorAll('[data-l]').forEach(i=>{const [r,c]=i.dataset.l.split(':').map(Number),cur=o.lines[r][c];if(i.value!==cur){log('ops',`Corrected line ${o.lines[r][0]} ${['','','description','quantity','unit price','delivery date'][c]}: <s style="color:var(--ink-3)">${cur}</s> → ${i.value}.`);o.lines[r][c]=i.value;o.ledited[r+':'+c]=true}});o.editing=false;toast('Changes saved');render()},
   validate:()=>{S.dialog='validate';render()},
   'close-d':()=>closeDlg(()=>{S.dialog=null;render()}),
   confirmval:()=>closeDlg(()=>{o.stage='validated';o.editing=false;S.dialog=null;log('ops','Validation confirmed. The reading is now the record.');log('agent','Compared with the PO: 7 differences, high risk. 5 routed to Adrian Smith, 2 to Rajan Nair.');toast('Validated. The agent has compared it with the PO.');render()}),
   dec:()=>{const d=o.diffs.find(x=>x.id===el.dataset.id);d.dec=d.dec===el.dataset.v?null:el.dataset.v;S.fx={dec:d.dec?d.id+d.dec:'',row:d.id};render()},
   acceptsug:()=>{o.diffs.filter(d=>d.own===S.user&&d.sug).forEach(d=>d.dec=d.sug);S.fx={all:1};toast('Suggestions applied. Check each before saving.');render()},
   savedec:()=>{S.dialog='save';render()},
   confirmsave:()=>closeDlg(()=>{const r=S.user;o.saved[r]=true;S.dialog=null;const ds=o.diffs.filter(d=>d.own===r),ov=ds.filter(d=>d.sug&&d.dec!==d.sug)
     log(r,`${r==='gr'?'Submitted':'Saved'} decisions: ${ds.filter(d=>d.dec==='accept').length} accepted, ${ds.filter(d=>d.dec==='reject').length} rejected.${ov.length?` ${ov.length} differ${ov.length===1?'s':''} from the agent’s suggestion: ${ov.map(d=>d.f.toLowerCase()).join(', ')}.`:''}`)
     if(o.saved.buyer&&o.saved.gr)log('agent','Every decision is in. Reply to the supplier drafted.');toast(r==='gr'?'Decisions submitted':'Decisions saved');render()}),
   reply:()=>{S.tab='Differences';S.view='order';S.dialog='reply';render()},
   send:()=>closeDlg(()=>{o.sent=true;S.dialog=null;log('buyer',`Reply sent to Helios Components AG${o.ver===2?' on version 2':''}.`);if(o.ver===1)log('agent','Watching the mailbox for a revised confirmation.');toast('Email sent to the supplier');render()}),
   revise:()=>{o.ver=2;o.sent=false;o.saved={buyer:false,gr:true};o.diffs=DIFFS2();log('agent','Revised confirmation 1505899/2 received and read. 2 differences remain; quantity and delivery now match the PO.');S.flash='row';setTimeout(()=>S.flash=null,1700);toast('Version 2 arrived');S.tab='Overview';render()},
   close:()=>{o.closed=true;log('buyer','Order closed.');log('sys','Confirmation archived with both versions.');toast('Order closed');render()},
   conn:()=>{const k=el.dataset.k;S.conn[k]=!S.conn[k];log('admin',`${k==='mail'?'Mailbox':'ERP system'} ${S.conn[k]?'connected':'disconnected'}.`);render()},
   auto:()=>{S.autonomy=el.dataset.k;toast('Autonomy updated');render()},
   sugg:()=>ask(el.dataset.q),
  }
  if(A[a]){e.preventDefault();A[a]()}
})
document.addEventListener('submit',e=>{const f=e.target;if(f.dataset.a==='chatform'){e.preventDefault();const q=f.q.value.trim();if(!q)return;ask(q)}})
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.a==='tone'){S.tone=t.value;render()}if(t.dataset.a==='fst'){S.fStatus[t.dataset.k]=t.checked;render()}})
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.a==='q'){S.q=t.value;render()}if(t.dataset.f){t.classList.toggle('changed',t.value!==O().fields[t.dataset.f])}if(t.dataset.l){const [r,c]=t.dataset.l.split(':').map(Number);t.classList.toggle('changed',t.value!==O().lines[r][c])}})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.dd){S.dd=null;render();return}if(e.key==='Escape'&&(S.dialog||S.menu||S.bell||S.help||S.filt)){S.dialog=null;S.menu=S.bell=S.help=S.filt=false;render()}})
render()

/* ---------- demo mode: ?demo=1 plays the whole order on its own, using the real controls ---------- */
if(DEMO){(async()=>{
  document.body.classList.add('demo')
  S.coach=false
  const sleep=(ms)=>new Promise(r=>setTimeout(r,ms))
  let paused=false
  const post=(m)=>{try{parent.postMessage(Object.assign({type:'oc:demo'},m),'*')}catch(e){}}
  addEventListener('message',e=>{const d=e.data||{};if(d.type==='oc:pause')paused=true;if(d.type==='oc:play')paused=false})
  const g=document.createElement('div');g.className='ghost';g.innerHTML='<i></i><svg viewBox="0 0 22 22"><path d="M3 2l15 7.5-6.3 1.7L9.6 18z" fill="#0F1115" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>';document.body.appendChild(g)
  const K=.72,gate=async()=>{while(paused)await sleep(150)}
  const find=(sel,txt)=>[...document.querySelectorAll(sel)].find(e=>!txt||e.textContent.replace(/\s+/g,' ').includes(txt))
  const wait=async(sel,txt,ms=3000)=>{const t=Date.now();let el;while(!(el=find(sel,txt))&&Date.now()-t<ms)await sleep(80);return el}
  let cx=700,cy=500
  const to=async(el,dx=0,dy=0)=>{if(!el)return;const r=el.getBoundingClientRect();cx=r.left+Math.min(r.width/2,60)+dx;cy=r.top+r.height/2+dy;g.style.transform=`translate(${cx}px,${cy}px)`;await sleep(620)}
  const click=async(sel,txt,o={})=>{await gate();const el=await wait(sel,txt);if(!el)return;if(el.getBoundingClientRect().bottom>innerHeight-8||el.getBoundingClientRect().top<70){el.scrollIntoView({block:'center',behavior:'smooth'});await sleep(500)}
    await to(el);g.classList.add('press');await sleep(130);const live=find(sel,txt)||el;live.click();await sleep((o.after||650)*K);g.classList.remove('press')}
  const rest=async(ms)=>{ms*=K;const t=Date.now();while(Date.now()-t<ms){await gate();await sleep(100)}}
  const scrollTo=async(y,ms=900)=>{window.scrollTo({top:y,behavior:'smooth'});await sleep(ms)}
  const STEPS=[
   {t:'A confirmation arrives',x:'The supplier’s PDF reaches the mailbox. The agent reads it, and David in operations opens his worklist.',run:async()=>{await rest(1300);await click('[data-a=login]',null,{after:1300});await rest(900);await click('tr.click')}},
   {t:'The agent shows what it read',x:'Every value has a confidence, set beside the supplier’s own document, so a person can check it against the source.',run:async()=>{await rest(2600);await to(find('.fl','Payment terms')||find('.fields'),0,0);await rest(1300);await to(find('.pdf .hl'),20,0);await rest(1500)}},
   {t:'Gate one: a person confirms',x:'Operations confirms the reading before anything is compared. Nothing moves on without it.',run:async()=>{await click('[data-a=validate]',null,{after:1100});await rest(1200);await click('[data-a=confirmval]',null,{after:1500})}},
   {t:'The agent compares with the PO',x:'Seven differences, rated by severity, each routed to the person who owns it. Adrian, the buyer, sees the order at the top of his list.',run:async()=>{await click('.me',null,{after:700});await click('[data-a=switch][data-r=buyer]',null,{after:1500});await rest(600);await click('tr.click',null,{after:1400});await rest(2600)}},
   {t:'Every flag shows its reasoning',x:'Each difference carries both values, a severity and a plain reason. The agent suggests; the buyer decides.',run:async()=>{await click('[data-a=tab][data-t=Differences]',null,{after:1500});await rest(1000);await click('[data-a=acceptsug]',null,{after:1100});await rest(700)}},
   {t:'Gate two: the buyer decides',x:'Adrian overrides one suggestion. The agent notes the difference, and he confirms.',run:async()=>{await click('[data-a=dec][data-id=terms][data-v=accept]',null,{after:900});await rest(500);await click('[data-a=savedec]',null,{after:1500});await rest(1400);await click('[data-a=confirmsave]',null,{after:1500})}},
   {t:'Quantity and delivery go to the store',x:'Rajan sees only what he can judge: the 500 units short, and a delivery six weeks late.',run:async()=>{await click('.me',null,{after:700});await click('[data-a=switch][data-r=gr]',null,{after:1500});await click('tr.click',null,{after:1300});await click('[data-a=tab][data-t=Differences]',null,{after:1500})}},
   {t:'Gate two, again: the recipient decides',x:'He accepts the shortfall, since stock covers it, and rejects the late delivery.',run:async()=>{await click('[data-a=dec][data-id=qty][data-v=accept]',null,{after:700});await click('[data-a=dec][data-id=date][data-v=reject]',null,{after:900});await click('[data-a=savedec]',null,{after:1400});await rest(900);await click('[data-a=confirmsave]',null,{after:1600})}},
   {t:'Gate three: the buyer sends the reply',x:'The agent has drafted the reply from every decision. Nothing leaves without the buyer.',run:async()=>{await click('.me',null,{after:700});await click('[data-a=switch][data-r=buyer]',null,{after:1400});await click('tr.click',null,{after:1300});await click('[data-a=tab][data-t=Differences]',null,{after:1300});await click('[data-a=reply]',null,{after:1700});await rest(1800);await click('[data-a=send]',null,{after:1700})}},
   {t:'The supplier revises. The agent compares again.',x:'Version two arrives. Quantity and delivery now match, so two differences remain.',run:async()=>{await click('[data-a=revise]',null,{after:2200});await rest(2400)}},
   {t:'One record, from first read to close',x:'Who did what, and when, stays in the activity log, whether it was the agent or a person.',run:async()=>{await click('[data-a=tab][data-t=Activity]',null,{after:1600});await rest(2800)}},
  ]
  const reset=()=>{const c=S.coach;S=fresh();S.coach=false;S.picked='ops';render();window.scrollTo(0,0);cx=700;cy=500;g.style.transform=`translate(${cx}px,${cy}px)`}
  post({ev:'ready',total:STEPS.length,steps:STEPS.map(s=>[s.t,s.x])})
  for(;;){
    reset();await sleep(700)
    for(let i=0;i<STEPS.length;i++){await gate();post({ev:'step',i,total:STEPS.length,t:STEPS[i].t,x:STEPS[i].x});await STEPS[i].run()}
    await rest(600);document.body.classList.add('leaving');await sleep(550);document.body.classList.remove('leaving')
  }
})()}
