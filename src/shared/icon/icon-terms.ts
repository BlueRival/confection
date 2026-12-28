// Related terms for every icon of the icon set (icon-paths), and a search over names and terms. A person who does not know that the icon is called
// "trash" types "delete", "bin" or "garbage", and finds it. The search runs in the page on this plain data, with no service behind it.
// Each term is something a person might type: another name of the same picture, what it is used for, what it shows, the area it
// belongs to, or another spelling. A term never repeats the name of the icon, because the search reads the names by itself.
import { ICON_PATHS } from './icon-paths';

// One comma separated line per icon keeps the list short to read and to review.
const TERMS_TEXT: Readonly<Record<string, string>> = {
  info: 'information, details, about, hint, tip, notice, note, learn more, i, circle i, message, explanation, information point, help text, more information, tooltip, status message, informational, fyi, lowercase i, circled i, learn, read more, description, hint text, about us',
  warning:
    'caution, alert, danger, triangle, exclamation, exclamation mark, attention, hazard, risk, beware, problem, notice, caution sign, yield, warning triangle, exclamation triangle, hazard sign, be careful, watch out, risk alert, attention required, careful, potential problem, alert triangle, advisory, heads up',
  emergency:
    'urgent, critical, stop sign, octagon, danger, alarm, alert, severe, crisis, exclamation, blocked, fatal, stop, sos, halt, red alert, high priority, urgent alert, emergency stop, severe alert, octagon warning, panic, incident, critical error, serious, mayday, immediate action',
  error:
    'failed, failure, wrong, invalid, problem, cross circle, x circle, mistake, rejected, fault, denied, cancelled, fail, failed action, x in circle, cross in circle, red circle, bad, not valid, invalid input, validation error, oops, something went wrong, exception, fatal error, unsuccessful, incorrect',
  success:
    'done, complete, completed, ok, valid, approved, passed, correct, confirmed, tick circle, check circle, accepted, checkmark in circle, tick in circle, green tick, well done, job done, task complete, saved ok, passed test, valid input, positive result, success message, finished, win, all good, resolved',
  check:
    'tick, checkmark, check mark, done, ok, yes, confirm, correct, accept, approve, verified, select, check box ticked, ticked, selected, right, true, agree, got it, tick mark, validate, finish, complete, correct answer, yes please, pass, mark done, check off',
  minus:
    'subtract, remove, less, decrease, dash, hyphen, negative, reduce, take away, zoom out, collapse, minus sign, horizontal line, bar, take out, less than one, deduct, reduce by one, decrement, negative sign, shrink, collapse section, hide details, short line, subtraction, delete item',
  plus: 'add, new, create, increase, more, positive, addition, insert, append, expand, zoom in, cross, plus sign, add item, add new, new item, create new, cross shape, increment, increase by one, positive sign, addition sign, more items, open new, make, insert new, add more',
  close:
    'x, cross, dismiss, cancel, exit, remove, shut, clear, times, quit, hide, abort, multiply, no, close window, close dialog, dismiss dialog, x mark, cross mark, times sign, delete, remove item, clear input, cancel action, exit dialog, close tab, stop, shut down, x button',
  menu: 'hamburger, navigation, three lines, nav, drawer, bars, burger, options, sidebar, toggle menu, lines, stack, hamburger menu, main menu, three bars, three horizontal lines, navigation menu, nav menu, side menu, sidebar menu, app menu, open menu, menu button, list of options, mobile menu, off canvas menu, drawer menu',
  search:
    'magnifier, magnifying glass, find, look up, lookup, query, lens, loupe, zoom, explore, seek, discover, magnifying lens, search bar, search box, find in page, find text, look for, search for, lookup field, magnify, inspect, query box, zoom glass, discover content, filter by text, search field',
  'chevron-down':
    'caret, angle, arrow, dropdown, drop down, expand, open, disclosure, below, show, v shape, select, down arrow, arrow down, expand section, open dropdown, show more, accordion, drop down arrow, select box, down caret, v arrow, disclosure triangle, scroll down, unfold',
  'chevron-up':
    'caret, angle, arrow, collapse, close, hide, disclosure, above, less, show less, top, ascending, up arrow, arrow up, collapse section, close dropdown, accordion, up caret, inverted v, disclosure triangle, scroll up, fold, upward, shrink',
  'chevron-left':
    'caret, angle, arrow, back, previous, prev, previous page, backwards, return, go back, west, less than, left arrow, arrow left, back arrow, back button, previous item, left caret, leftward, backward, left angle, step back, navigate back, pagination, carousel, previous slide, breadcrumb',
  'chevron-right':
    'caret, angle, arrow, next, forward, next page, proceed, continue, more than, advance, east, go, right arrow, arrow right, next arrow, next button, next item, right caret, rightward, forward arrow, right angle, step forward, navigate forward, pagination, carousel, next slide, drill down',
  'arrow-right':
    'next, forward, go, proceed, continue, east, direction, pointer, navigate, advance, move on, long arrow, forward arrow, arrow forward, next arrow, east arrow, rightward, go forward, go next, next page, next step, navigation, pagination, carousel, wizard, stepper, arrowhead, shaft, horizontal arrow, continue button, submit step',
  'arrow-left':
    'back, previous, return, go back, west, direction, pointer, navigate, backward, reverse, long arrow, undo, back arrow, arrow back, west arrow, leftward, backward arrow, previous page, last page, back button, retreat, history, turn back, navigation, pagination, carousel, wizard, stepper, arrowhead, head, shaft, line, point, horizontal arrow, prior, earlier, step back',
  'arrow-up':
    'north, ascend, raise, increase, direction, pointer, higher, rise, top, upward, scroll to top, long arrow, north arrow, arrow north, upward arrow, back to top, go to top, move up, scroll up, rise up, increase arrow, vertical arrow, arrowhead, shaft, ascending, up direction, top of page',
  'arrow-down':
    'south, descend, lower, decrease, direction, pointer, below, fall, bottom, downward, scroll to bottom, long arrow, south arrow, arrow south, downward arrow, go to bottom, move down, scroll down, drop down, decrease arrow, vertical arrow, arrowhead, shaft, descending, down direction, bottom of page, jump down',
  sort: 'order, arrange, reorder, rank, swap, sorting, organize, organise, two arrows, up and down, toggle order, transfer, sort order, sort list, sort by, order by, up down arrows, swap vertical, vertical swap, reverse order, arrange items, column sort, rearrange, two way arrows, sort toggle, ascending descending, change order',
  'more-horizontal':
    'ellipsis, dots, three dots, overflow, meatball, options, actions, menu, extra, see more, additional, hidden items, three dots horizontal, horizontal dots, horizontal ellipsis, more actions, more options, more menu, overflow menu, row actions, additional options, show more, three horizontal dots, dot menu, action menu, hidden options',
  external:
    'open in new tab, new window, outside link, launch, external link, popout, pop out, open, leave, jump, redirect, visit, open externally, new tab, external site, outbound link, open link, open in browser, leave site, arrow out of box, box and arrow, go to site, visit site, off site, open elsewhere, pop out window, link out',
  download:
    'save, get, fetch, import, receive, pull, install, arrow down, save to device, retrieve, transfer in, tray, save file, download file, download to device, get file, arrow into tray, down to tray, pull down, download button, save offline, store locally, save as, export file, fetch file, grab',
  upload:
    'send, put, push, publish, export, attach file, post, transfer, arrow up, share file, submit file, tray, upload file, send file, upload to server, put file, arrow out of tray, up from tray, upload button, post file, import file, add file, push up, publish file, submit upload, drop file, share upload',
  filter:
    'funnel, refine, narrow, sieve, sort out, criteria, limit, narrow down, search options, conditions, query, show only, filter list, filter results, funnel shape, narrow results, refine results, refine search, search filter, show only some, hide some, apply filter, sieve out, triangle funnel, data filter',
  edit: 'pencil, write, modify, change, update, compose, rename, draft, revise, annotate, pen, amend, edit text, edit item, change item, modify entry, rewrite, update entry, edit mode, writing, pen and paper, make changes, correct, fix text, rename item, customize',
  trash:
    'bin, garbage, rubbish, delete, remove, discard, waste, can, lid, dustbin, recycle, junk, erase, wastebasket, destroy, trash can, garbage can, rubbish bin, delete item, remove item, bin lid, throw away, discard item, empty trash, move to trash, wastebin, dispose, get rid of, recycle bin, delete file',
  copy: 'duplicate, clone, replicate, copy paste, two sheets, twin, backup, mirror, copies, same, double, clipboard, copy to clipboard, copy text, copy item, copy file, duplicate item, clone item, two documents, overlapping pages, overlapping squares, make a copy, copy link, copy code, duplicate page, replicate item, double page',
  eye: 'view, show, visible, see, watch, look, preview, vision, visibility, display, reveal, observe, show password, view item, visible password, preview item, see more, look at, eyeball, watch item, display password, reveal password, show text, open eye, watching, views, show details',
  'eye-off':
    'hide, hidden, invisible, conceal, mask, blind, unseen, privacy, hide password, no view, obscure, visibility, conceal password, eye slash, crossed eye, slashed eye, closed eye, not visible, hide item, make invisible, stop watching, mask text, hidden password, do not show, private view, turn off view',
  home: 'house, main, start, homepage, landing, dashboard, residence, building, front page, root, index, base, dwelling, home page, main page, start page, go home, back to start, home screen, home button, front door, landing page, dashboard home, house shape, my home, welcome page, return home',
  settings:
    'gear, cog, cogwheel, preferences, options, configuration, config, setup, controls, tools, customize, admin, adjust, system, spanner, cog wheel, settings gear, preference, app settings, account settings, system settings, configure, tweak, control panel, gears, machine, mechanism, tune settings, set up',
  bell: 'notification, notifications, notify, alert, alarm, ring, reminder, chime, notice, announcement, ringer, subscribe, buzz, notification bell, alarm bell, ring bell, notify me, alerts, new notification, reminders, subscribe to alerts, push notification, door bell, doorbell, school bell, jingle, tolling',
  document:
    'file, page, paper, text, sheet, doc, report, note, contract, form, record, article, text file, pdf, text document, paper document, written document, letter, page of text, sheet of paper, word processor, word document, doc file, report page, paperwork, article page, contract page, text page',
  chart:
    'bar chart, graph, analytics, statistics, stats, data, report, metrics, histogram, columns, bars, reporting, insights, diagram, visualization, bar graph, column chart, vertical bars, statistics chart, data chart, sales chart, report chart, performance chart, results, kpis, dashboard chart, growth bars, stats graph, histogram chart',
  lock: 'secure, security, locked, padlock, private, protect, password, safe, closed, privacy, encrypted, secret, restricted, authentication, locked item, secure item, padlock closed, closed lock, lock down, protected item, private item, password protected, keep safe, safety lock, restrict access, access restricted, encrypt, lock screen',
  help: 'question, question mark, support, faq, assistance, hint, guide, how to, ask, why, unknown, what is, tutorial, aid, help center, help desk, get help, need help, question mark circle, help me, support center, faq page, how do i, ask a question, user guide, instructions, assist, contact support, help button',
  clock:
    'time, watch, hour, minutes, timer, schedule, duration, wait, pending, late, timestamp, deadline, o clock, clock face, time of day, current time, analog clock, wall clock, watch face, stopwatch, time left, hours and minutes, elapsed time, clock hands, appointment time, opening hours, time zone, what time',
  printer:
    'print, printing, printout, hard copy, paper, output, fax, office, ink, laser, document print, press, print page, print document, print button, paper printer, office printer, inkjet, send to printer, hard copy print, print out, print preview, copier, print job, laser printer',
  folder:
    'directory, files, storage, category, collection, organize, organise, group, library, binder, project, container, path, location, file folder, directory folder, closed folder, manila folder, document folder, my files, file manager, file storage, save location, project folder, group files, files folder, tab folder',
  sun: 'light, bright, brightness, day, daylight, light mode, sunny, weather, sunshine, summer, solar, morning, sunrise, hot, daytime, bright mode, light theme, day mode, daytime mode, clear sky, sun rays, sun with rays, brightness up, sunlight, shine, warm, sunny day, lighten',
  moon: 'night, dark, dark mode, crescent, sleep, evening, nighttime, lunar, midnight, bedtime, theme, dim, do not disturb, night mode, dark theme, night time, crescent moon, sleep mode, night sky, lunar phase, dark appearance, bedtime mode, goodnight, dim screen, evening mode, half moon, stars and moon, darken',
  globe:
    'world, earth, planet, international, global, internet, web, worldwide, network, website, browser, region, locale, universe, world map, earth globe, planet earth, global web, world wide web, www, internet connection, languages, countries, international site, public web, browse web, sphere',
  cloud:
    'weather, sky, online, storage, hosting, remote, server, backup, sync, cloudy, internet, cloud storage, overcast, network, cloud computing, cloud service, cloud server, cloud backup, cloud sync, online storage, saas, weather cloud, cloudy sky, remote storage, in the cloud, web service, hosted, cloud drive',
  shield:
    'security, protection, protect, guard, defense, defence, safe, privacy, antivirus, secure, badge, safety, armor, firewall, security shield, protective shield, guard shield, defence shield, safety shield, privacy shield, protection badge, secure badge, defender, firewall shield, cyber security, safe browsing, coat of arms, keep safe',
  calendar:
    'date, schedule, event, appointment, day, month, agenda, planner, diary, meeting, booking, deadline, time, year, reminder, calender, calendar page, date picker, pick a date, month view, day planner, event date, schedule date, diary page, wall calendar, appointments, due date, calendar grid, dates',
  person:
    'user, account, profile, people, human, avatar, member, individual, contact, me, man, woman, identity, customer, someone, single user, one person, user profile, my account, profile picture, head and shoulders, silhouette, human figure, contact person, account holder, login user, who, guest',
  building:
    'office, company, business, organization, organisation, enterprise, headquarters, tower, city, skyscraper, work, corporate, apartment, bank, office building, company building, tall building, city building, business building, corporate building, tower block, workplace building, firm, town, urban',
  mail: 'envelope, email, e-mail, message, inbox, letter, post, send mail, correspondence, newsletter, contact, mailbox, unread, messages, sealed envelope, new mail, new email, inbox mail, message envelope, letter envelope, send email, e mail, electronic mail, post office, mail box, postal',
  phone:
    'call, telephone, handset, dial, ring, contact, landline, support, voice, hotline, receiver, number, talk, phone call, make a call, call us, ring up, old phone, contact by phone, call center, voice call, dial pad, phone number, customer service',
  'map-pin':
    'location, place, marker, gps, address, destination, locate, position, geolocation, where, spot, point of interest, waypoint, store locator, pin on map, map marker, location pin, location marker, place marker, address pin, drop pin, locator, find location, current location, store location, you are here, geo pin, teardrop pin, place pin',
  paste:
    'clipboard, insert, put, stick, glue, copy paste, paste in, place, drop, clipboard paste, import, add from clipboard, paste from clipboard, paste text, clipboard with page, paste item, paste in place, insert from clipboard, paste here, put in, clipboard and paper, paste content, paste copied, clipboard board, drop in, paste link, paste special',
  cut: 'scissors, snip, trim, clip, cut out, shear, remove, split, shears, clipboard cut, divide, cut and paste, chop, slice, cut text, cut item, snip tool, hair cut, paper cutting, trim video, split clip, remove and copy, move text, blades, crop away',
  save: 'floppy disk, floppy, disk, store, keep, write, persist, save changes, commit, storage, diskette, save file, record, save document, save work, floppy drive, retro save, store changes, keep changes, apply changes, save progress, save draft, write to disk, backup file',
  undo: 'revert, rollback, back, step back, reverse, cancel, restore, turn back, previous, undo action, curved arrow, take back, ctrl z, undo change, undo last action, go back, undo typing, revert change, back arrow curved, curved back, reverse action, cancel last, rollback change, left curved arrow, restore previous, previous state, oops',
  redo: 'repeat, again, forward, reapply, step forward, restore, redo action, curved arrow, do again, replay, ctrl y, move forward, redo change, redo last action, go forward, redo typing, reapply change, forward arrow curved, curved forward, turn forward, repeat action, right curved arrow, restore undone, next state, forwards, replay action',
  refresh:
    'reload, update, renew, restart, retry, refresh page, rotate, circular arrow, again, reset, recycle, spin, reload page, refresh data, update data, circular arrows, rotating arrows, round arrow, loop arrow, try again, retry action, renew data, restart page, spinner, reset view, get latest, fetch again',
  sync: 'synchronize, synchronise, update, swap, exchange, two way, back and forth, refresh, cycle, rotate, match, reconcile, loop, backup, sync data, sync files, synchronize files, two arrows circle, swap arrows, back and forth arrows, cycle arrows, cloud sync, keep in sync, update both, merge changes, mirror data, bidirectional, two way sync, exchange data, match devices',
  share:
    'send, distribute, social, forward, export, post, publish, give, network, connect, spread, collaborate, invite, show others, share link, share item, share with others, send to, social share, share button, three dots connected, nodes, connected dots, share to network, spread the word, post to, give access, collaborate with, share document, publish to',
  link: 'url, hyperlink, chain, anchor, connect, attach, web address, href, chain link, reference, join, connection, permalink, link to page, web link, web url, url link, chain links, two links, copy link, paste link, hyperlinks, connect pages, link address, shareable link, interlocked, permanent link, deep link',
  unlink:
    'break link, remove link, detach, broken chain, broken link, disconnect, unchain, break, separate, unhook, remove hyperlink, sever, no link, unlink page, remove url, disconnect link, broken chain link, cut link, detach link, link removed, split chain, no hyperlink, disconnected, delink, break chain, unbind, clear link',
  attach:
    'paperclip, clip, attachment, add file, append, include, enclose, upload file, file attach, staple, fasten, attach file, attachment clip, paper clip, add attachment, clip file, attached file, email attachment, attach document, include file, bind, pin file, fasten file, hold together, clamp, add document',
  send: 'submit, deliver, post, paper plane, dispatch, message, transmit, mail, forward, go, reply, share, plane, airplane, send message, send email, send now, paper airplane, plane shape, submit message, post message, deliver message, dispatch message, fly, send it, transmit message, send button, share by message, go button',
  reply:
    'respond, answer, response, return, back, comment on, reply to, answer back, turn around, curved arrow, message back, respond to, reply all, reply to message, reply to email, respond to message, reply back, answer message, curved back arrow, reply button, reply to comment, return message, turn arrow, back arrow curved, send reply, respond to sender, return mail',
  forward:
    'pass on, resend, share, forward message, redirect, send on, onward, next, curved arrow, forwarding, relay, forward email, ahead, pass along, share onward, curved forward arrow, forward button, send to someone else, redirect mail, relay message, resend message, forward arrow curved, next person, send along, fwd, share message',
  archive:
    'store, box, storage, backup, keep, file away, history, records, old, put away, vault, cabinet, save, move to archive, archive item, archive box, archive email, store away, storage box, file box, old items, put in storage, archived, long term storage, records box, back up files, hide away, historical records',
  pin: 'thumbtack, tack, push pin, pushpin, stick, fix, attach, keep on top, pinned, stay, sticky, important, mark, keep, pin item, pin to top, drawing pin, pinned item, pin message, stick to top, keep at top, pin note, pin down, stay on top, fix in place, anchor, attach to board',
  bookmark:
    'save, favourite, favorite, reading list, saved, mark, tag, remember, page marker, ribbon, later, read later, keep, bookmarks, bookmark page, save for later, saved item, saved page, favorite page, mark page, page ribbon, add bookmark, reading marker, bookmark ribbon, remember page, saved list, keep for later, collect',
  flag: 'report, mark, banner, pennant, country, signal, important, milestone, nation, goal, finish, highlight, flagged, issue, flag item, flag post, report post, mark as important, red flag, pennant flag, waving flag, finish line, checkpoint, banner flag, signal flag, flag content, raise flag, country flag, mark for follow up',
  star: 'favorite, favourite, rating, rate, review, like, best, important, featured, highlight, rank, score, special, quality, star rating, five stars, favorite item, favourite item, starred, mark favorite, add to favorites, rate item, rating star, gold star, star shape, five point star, top rated, featured item, bookmark star',
  heart:
    'love, like, favorite, favourite, health, care, romance, wishlist, affection, valentine, follow, passion, loved, emotion, heart shape, red heart, like item, favorite item, love it, add to wishlist, add to favourites, liked, health heart, heart rate, i love, support item, fan, adore, valentines',
  'thumbs-up':
    'like, approve, agree, good, yes, positive, ok, accept, vote up, upvote, praise, great, support, nice, endorse, thumbs up sign, like button, like this, good job, well done, approve item, vote yes, agree with, positive feedback, positive vote, hand up, hand like, give a like, yay, recommend',
  'thumbs-down':
    'dislike, disapprove, disagree, bad, no, negative, reject, vote down, downvote, poor, decline, oppose, unlike, rejection, thumbs down sign, dislike button, dislike this, bad job, not good, disapprove item, vote no, disagree with, negative feedback, negative vote, hand down, hand dislike, give a dislike, nay, not helpful',
  'zoom-in':
    'magnify, enlarge, bigger, closer, magnifier plus, increase size, scale up, grow, zoom plus, larger, enhance, magnifying glass plus, zoom in on, magnify more, increase zoom, make larger, make bigger, magnifying glass with plus, lens plus, closer look, enlarge view, zoom closer, scale up view, enhance view, bigger view, zoom plus sign, zoom in view',
  'zoom-out':
    'shrink, reduce, smaller, further, magnifier minus, decrease size, scale down, zoom minus, farther, wider, magnifying glass minus, overview, zoom out of, magnify less, decrease zoom, make smaller, shrink view, magnifying glass with minus, lens minus, wider view, reduce view, zoom further, scale down view, smaller view, zoom minus sign, zoom out view',
  expand:
    'grow, enlarge, bigger, widen, extend, unfold, full screen, fullscreen, spread, outward arrows, stretch, scale up, show more, corners, expand view, expand window, expand panel, expand to full screen, enter full screen, open fullscreen, arrows apart, arrows out, four corners, make larger, enlarge window, grow view, diagonal arrows, spread out, fit to screen',
  collapse:
    'shrink, fold, minimize, close up, reduce, smaller, hide, compress, narrow, contract, inward arrows, show less, condense, collapse view, collapse panel, exit full screen, leave full screen, close fullscreen, arrows together, arrows in, four corners in, make smaller, shrink window, shrink view, diagonal arrows in, fold up, pull in, compact view',
  maximize:
    'maximise, fullscreen, full screen, enlarge, window, bigger, largest, fit screen, restore, square, max, full size, maximize window, maximise window, window maximize, full window, enlarge window, fill screen, window button, single square, box shape, restore down, make window bigger, window controls, title bar button, square outline, expand window',
  minimize:
    'minimise, shrink, smaller, window, hide window, taskbar, dash, reduce, min, lower, tray, smallest, line, minimize window, minimise window, window minimize, small window, shrink window, window button, window controls, title bar button, underscore, flat line, send to taskbar, minimize app, collapse window, dock window',
  'drag-handle':
    'grip, grab, reorder, move, six dots, dots, drag and drop, draggable, rearrange, sort, grabber, hold, reposition, dots grid, six dot grip, grab handle, grip handle, move item, reorder item, reorder rows, drag to reorder, drag to move, dotted handle, move handle, sortable, drag area, rearrange items, hold to move',
  'more-vertical':
    'kebab, ellipsis, three dots, dots, overflow, options, actions, menu, extra, see more, additional, hidden items, context menu, three dots vertical, vertical dots, vertical ellipsis, kebab menu, more actions, more options, more menu, overflow menu, row actions, additional options, show more, three vertical dots, dot menu, action menu, hidden options',
  'sort-ascending':
    'a to z, az, alphabetical, low to high, smallest first, oldest first, increasing, order, rise, ascend, smallest to largest, up order, sort a z, ascending order, sort up, order ascending, smallest to biggest, lowest first, first to last, sort low high, sort oldest, increase order, a to z sort, numeric ascending, small to large, bars ascending',
  'sort-descending':
    'z to a, za, reverse alphabetical, high to low, largest first, newest first, decreasing, order, reverse order, falling, descend, latest first, sort z a, descending order, sort down, order descending, biggest to smallest, highest first, last to first, sort high low, sort newest, decrease order, z to a sort, numeric descending, large to small, bars descending',
  'add-circle':
    'plus circle, circle plus, new, create, add item, insert, append, more, increase, positive, make new, round plus, plus button, add button, new button, create button, plus in circle, circled plus, round add, add new item, add more, floating add, fab, add record, add entry, add row, plus within circle, create new item',
  'remove-circle':
    'minus circle, circle minus, subtract, take away, remove item, decrease, less, negative, round minus, minus button, clear, exclude, no entry, remove button, delete button, minus in circle, circled minus, round remove, remove from list, take out, exclude item, delete row, remove entry, drop item, minus within circle, do not enter, no entry sign, remove row',
  power:
    'on off, shutdown, shut down, switch, turn off, turn on, standby, energy, start, quit, restart, button, reboot, off, power button, on off button, power switch, switch on, switch off, shutdown button, power off, power on, sleep button, start up, circle with line, standby button, logout power',
  'log-in':
    'login, sign in, signin, enter, authenticate, access, door, arrow in, join, get in, log on, logon, welcome, sign in to account, enter account, access account, sign on, login button, get started, member login, user login, door with arrow, arrow into door, arrow into box, open account, begin session, authenticate user',
  'log-out':
    'logout, sign out, signout, exit, leave, quit, depart, log off, logoff, end session, door, arrow out, disconnect, get out, bye, log out of account, sign out of account, leave account, exit account, sign off, logout button, end the session, door with arrow, arrow out of door, arrow out of box, close account, finish session, log off account, bye bye, leave site',
  users:
    'people, group, team, members, crowd, accounts, staff, community, persons, audience, contacts, employees, customers, friends, collaborators, user group, group of people, multiple users, several people, team members, two people, community members, group chat, user list, all users, members list, social group, crowd of people, shared with',
  'user-add':
    'new user, invite, invite user, register, sign up, signup, create account, new member, add person, add account, join, enroll, person plus, follow, add new user, invite person, invite member, new account, create user, create account for, register user, join us, follow person, add friend, add contact, person with plus, add team member, new person',
  'user-check':
    'verified user, approved user, verify, verified, approve, confirmed, validated, accepted, authorized, authorised, account verified, person check, identity verified, trusted, user verified, verified account, verified person, approved account, approve user, confirmed user, account approved, identity check, person with check, trusted user, authorized user, validated account, user confirmed, vetted, user ok',
  briefcase:
    'work, job, business, portfolio, career, case, suitcase, professional, office, employment, bag, luggage, projects, workplace, work bag, business bag, office bag, jobs, job board, careers page, work portfolio, work case, carry case, business case, executive, professional bag, my work',
  chat: 'conversation, talk, speech bubble, message, messaging, bubble, messages, discuss, dialogue, support, live chat, chatting, text, sms, communicate, chat bubble, speech balloon, talk bubble, live support, chat message, chat window, instant message, direct message, dm, messenger, chat room, conversation bubble, send a message, text message, discussion bubble',
  comment:
    'remark, note, feedback, reply, annotation, review, speech bubble, discussion, say, opinion, post, bubble, thread, respond, add comment, comment bubble, comment box, add a comment, leave a comment, write a comment, speech balloon, remark box, feedback box, comments section, thread reply, annotate, review comment, note bubble, say something, view comments',
  map: 'location, navigation, directions, route, atlas, geography, area, folded map, plan, travel, place, region, guide, gps, terrain, map view, street map, folded paper map, road map, route map, travel map, atlas page, find directions, navigation map, area map, geography map, trip planner, map of area, show map, treasure map',
  compass:
    'direction, navigation, navigate, north, explore, discover, orientation, bearing, heading, guide, find way, journey, travel, needle, browse, compass needle, compass rose, direction finder, find your way, magnetic north, navigation tool, explore page, discover page, orientation tool, point north, wayfinding, true north, bearing finder, exploration, adventure',
  'cloud-upload':
    'backup, send to cloud, upload to cloud, sync up, save to cloud, put online, publish, push, cloud save, store online, host, deploy, cloud storage, upload to the cloud, cloud with up arrow, back up to cloud, sync to cloud, send to the cloud, cloud backup, save online, publish online, put on server, upload online, up to cloud, store in cloud, deploy online, push to cloud',
  'cloud-download':
    'get from cloud, download from cloud, restore, fetch, pull, sync down, retrieve, cloud storage, save offline, import, receive, install, bring, download from the cloud, cloud with down arrow, restore from cloud, sync from cloud, get from the cloud, cloud restore, fetch from cloud, pull from cloud, download online, down from cloud, from cloud, load from cloud, cloud pull, save to device, retrieve from cloud',
  database:
    'data, storage, db, sql, tables, records, store, datastore, cylinder, data store, rows, backend, repository, warehouse, data base, database cylinder, data cylinder, data storage, stacked disks, database server, store data, sql database, data tables, data warehouse, data lake, stored records, database storage, data bank, disk stack',
  server:
    'host, hosting, rack, backend, datacenter, data center, machine, computer, node, infrastructure, hardware, network, mainframe, web server, server rack, server box, web host, hosting server, data center server, stacked servers, server room, rack server, backend server, network server, cloud server, host machine, server unit, blade server, computing node',
  'folder-open':
    'opened folder, open directory, browse, explore files, files, directory, contents, show files, unfolded, load, recent, workspace, browse files, project, opened directory, browse folder, open files, show folder contents, folder contents, folder with files, open project, open workspace, open recent, load folder, view folder, folder expanded, reveal in folder, file browser',
  file: 'document, page, paper, sheet, doc, record, attachment, text file, data file, item, storage, folded corner, blank, new file, report, blank page, plain file, generic file, page with corner, paper sheet, new document, new page, folded page, file page, empty file, single file, file item, create file',
  image:
    'picture, photo, photograph, pic, photography, gallery, landscape, media, thumbnail, illustration, graphic, jpg, png, artwork, mountain, visual, image file, photo file, picture file, image gallery, photo gallery, photos, pictures, images, landscape picture, mountain and sun, picture frame, upload photo, add image, add photo, jpeg',
  camera:
    'photo, photography, picture, snapshot, shoot, capture, lens, photograph, take photo, digital camera, snap, selfie, screenshot, shutter, camera lens, take a picture, take a photo, snap a photo, photo camera, still camera, camera shutter, capture photo, scan with camera, upload photo, photo booth, camera button, dslr, point and shoot',
  video:
    'movie, film, clip, camcorder, footage, recording, media, play, stream, watch, cinema, video camera, record video, vlog, webcam, video clip, video file, movie camera, record a video, play video, film clip, video call, video player, video message, video chat, video stream, motion picture, watch video, movie clip',
  microphone:
    'mic, audio, record, voice, sound, speak, recording, podcast, speech, dictation, talk, input, voice input, karaoke, sing, voice search, voice recording, record audio, record voice, voice message, audio recording, speak now, voice command, voice typing, talk to speak, speech to text, studio mic, hot mic, unmute, sound recording',
  speaker:
    'audio, sound, loudspeaker, volume, output, music, listen, speakers, hear, playback, noise, announce, broadcast, stereo, loud, speaker box, loud speaker, sound speaker, audio speaker, volume speaker, speaker cone, sound output, play sound, sound on, speaker with waves, sound waves, hear sound, audio output, turn up sound, voice output',
  volume:
    'sound, audio, loudness, speaker, loud, level, volume up, noise, increase sound, amplify, speaker waves, hear, output, gain, sound level, turn up, volume control, volume level, sound volume, sound control, turn up volume, increase volume, louder, raise volume, loud sound, speaker with sound waves, audio level, volume slider, sound on, adjust volume',
  captions:
    'subtitles, closed captions, cc, transcript, words, text on screen, speech, dialogue, spoken text, video text, deaf, hard of hearing, subtitle, sdh, caption, translation, foreign language, lyrics, read along, show words',
  'picture-in-picture':
    'pip, small window, floating video, mini player, pop out, overlay video, keep watching, floating window, detach, corner video, miniplayer, float, small player, video in corner, pop out player, watch while browsing, inset',
  mute: 'silent, silence, quiet, sound off, no sound, volume off, muted, speaker off, hush, audio off, no audio, disable sound, unsound, mute sound, mute audio, mute microphone, sound muted, speaker muted, volume muted, turn off sound, turn sound off, silent mode, quiet mode, speaker with x, speaker with slash, no volume, audio muted',
  headphones:
    'headset, earphones, earbuds, listen, audio, music, sound, listening, podcast, support, hear, earpiece, wireless, stereo, headphone, dj, over ear headphones, headset audio, ear phones, ear buds, music listening, listen to music, personal audio, audio headset, support headset, customer support, sound headset, music lover, dj headphones',
  book: 'read, reading, manual, library, documentation, docs, guide, novel, textbook, ebook, learn, study, handbook, knowledge, notebook, open book, closed book, book pages, reading book, library book, user manual, instruction book, documentation book, learn more, knowledge base, wiki, encyclopedia, textbook page, notebook pages',
  tag: 'label, price tag, category, keyword, badge, marker, price, tags, classify, metadata, hashtag, sticker, topic, mark, ticket, labels, tag label, label tag, product tag, name tag, tagged, add tag, tag item, tag with hole, category tag, gift tag, sale tag, keyword tag, assign label, labels list',
  key: 'password, access, security, login, credentials, unlock, secret, api key, passkey, authentication, token, lock and key, license, entry, keys, private key, door key, house key, old key, skeleton key, key to unlock, access key, security key, password key, secret key, license key, product key, key ring',
  unlock:
    'unlocked, open lock, open, access, unsecure, unsecured, insecure, public, padlock, release, decrypt, authorize, allow, unprotected, opened padlock, unlock item, open padlock, padlock open, unlocked padlock, lock open, unlocked state, remove lock, unprotect, access granted, grant access, release lock, no password, unlocked item, make public',
  'shield-check':
    'verified, secure, security check, protected, safe, trusted, approved, safety, protection, validated, safeguard, compliance, antivirus, guard, certified, passed, shield with check, shield with tick, security verified, verified safe, protected status, security ok, safe and secure, trust badge, compliance badge, secure and verified, protection active, antivirus ok, safety check, safe badge, secured',
  'credit-card':
    'payment, pay, bank card, plastic card, debit, billing, checkout, finance, purchase, money, plastic, transaction, charge, atm, debit card, payment card, card payment, pay by card, pay with card, card details, visa, mastercard, plastic money, billing card, card number, add card, checkout payment',
  cart: 'shopping cart, basket, trolley, checkout, shop, store, buy, purchase, ecommerce, e-commerce, order, shopping, retail, add to cart, groceries, shopping trolley, shopping basket, add to basket, view cart, my cart, go to checkout, online shop, web shop, e shop, store cart, buy now',
  bag: 'shopping bag, tote, purse, handbag, carrier, shop, store, buy, purchase, retail, luggage, sack, satchel, shopping, backpack, carrier bag, paper bag, tote bag, hand bag, bag of goods, shop bag, my bag, view bag, add to bag, store bag, gift bag, shop purchase, retail bag, buy bag',
  gift: 'present, surprise, reward, bonus, box, wrapped, birthday, offer, ribbon, giveaway, promotion, voucher, coupon, holiday, perk, gift box, present box, wrapped present, wrapped gift, birthday present, christmas gift, gift wrap, gift card, reward box, surprise box, gift with bow, bow and box, special offer, free gift',
  truck:
    'delivery, shipping, shipment, lorry, transport, freight, van, logistics, cargo, vehicle, courier, haulage, dispatch, moving, fulfillment, tracking, delivery truck, shipping truck, delivery van, freight truck, lorry truck, cargo truck, moving truck, courier van, order on the way, shipping status, track delivery, track order, free shipping, fast delivery, haul',
  package:
    'parcel, box, shipment, delivery, bundle, product, cargo, crate, carton, item, order, shipping, packaging, module, library, dependency, package box, parcel box, shipping box, cardboard box, delivery box, delivery package, shipped package, order package, product box, cube, 3d box, npm package, software package, track package, crate box',
  wallet:
    'money, cash, funds, payment, purse, finance, balance, billfold, pay, savings, wealth, account balance, credit, billing, coins, pocket, money wallet, cash wallet, digital wallet, e wallet, my wallet, wallet balance, pocket wallet, billfold wallet, store money, payment wallet, add funds, top up, pay with wallet',
  receipt:
    'invoice, bill, proof of purchase, transaction, payment, order, statement, ticket, slip, purchase, expense, checkout, sales slip, paid, billing, tab, paper receipt, sales receipt, purchase receipt, payment receipt, order receipt, itemized bill, bill of sale, statement of account, expense report, paid invoice, tax invoice, till receipt',
  calculator:
    'calculate, math, maths, arithmetic, sums, numbers, accounting, add up, compute, calculation, finance, total, estimate, abacus, budget, digits, pocket calculator, desk calculator, calculate total, math tool, number crunching, add numbers, sum up, number pad, calculation tool, accounting tool, budget tool, tax calculator, price calculator, figure out',
  lightbulb:
    'idea, light bulb, bulb, tip, hint, inspiration, suggestion, innovation, think, bright idea, insight, creative, lamp, eureka, solution, advice, idea bulb, electric bulb, bulb light, new idea, big idea, tip of the day, have an idea, suggestion bulb, brainwave, think of, creative idea, spark',
  rocket:
    'launch, startup, start up, space, deploy, release, boost, fast, speed, spaceship, ship, blast off, liftoff, publish, growth, go live, rocket ship, rocket launch, launch rocket, space rocket, space ship, take off, fast launch, boost speed, go to space, lift off, spacecraft, speed up launch',
  target:
    'goal, aim, bullseye, objective, focus, dartboard, crosshair, mission, dart, destination, precision, archery, accuracy, kpi, bulls eye, bullseye target, aim target, dart target, archery target, target goal, goals, set goal, hit target, concentric circles, rings, crosshair target, focus target, mission target',
  trophy:
    'winner, win, prize, award, cup, achievement, champion, victory, first place, reward, success, competition, leaderboard, medal, best, golden, trophy cup, winner cup, gold cup, award cup, prize cup, first prize, champion trophy, victory cup, achievement unlocked, top rank, best of, hall of fame, sports trophy',
  award:
    'medal, badge, ribbon, prize, rosette, achievement, honor, honour, certificate, reward, recognition, winner, quality, merit, first place, accolade, award badge, award ribbon, prize ribbon, rosette badge, medal ribbon, certificate badge, honor badge, honour badge, merit award, quality badge, best in class, badge of honor, winner ribbon, recognition award, certified',
  'graduation-cap':
    'education, school, university, college, student, degree, learning, mortarboard, academic, diploma, graduate, course, study, teaching, training, hat, graduation hat, mortar board, square academic cap, college hat, school cap, student hat, degree cap, academic hat, courses, training course, e learning',
  play: 'start, begin, run, resume, media, player, audio, video, music, triangle, go, watch, listen, playback, launch, execute, play button, play media, play video, play audio, play music, play song, start playing, start video, triangle pointing right, play triangle, resume playing, play now, run video, play sound',
  pause:
    'hold, break, wait, suspend, halt, freeze, media, player, audio, video, two bars, interrupt, standby, rest, intermission, pause button, pause media, pause video, pause audio, pause music, pause song, pause playing, two vertical bars, double bars, pause now, hold on, wait a moment, suspend playback, halt playback',
  stop: 'end, halt, terminate, finish, square, media, player, audio, video, cease, abort, kill, quit, cancel, break off, stop button, stop media, stop video, stop audio, stop music, stop playing, stop recording, stop now, filled square, square button, terminate process, end playback, halt playback, stop process',
  'skip-forward':
    'next, next track, next song, next chapter, jump ahead, skip ahead, media, player, audio, music, following, end, last, advance, skip forward button, next track button, next song button, skip to next, skip to end, skip ahead one, next video, next episode, jump to next, bar and triangle, triangle and bar, following track, track forward, play next, go to next',
  'skip-back':
    'previous, previous track, prev, previous song, jump back, restart, beginning, media, player, audio, music, last track, return, skip back button, previous track button, previous song button, skip to previous, skip to start, skip to beginning, go to start, previous video, previous episode, jump to previous, bar and triangle left, track back, go to previous, restart track, last song',
  'fast-forward':
    'ffwd, speed up, faster, double arrow, quick, skip ahead, media, player, audio, video, accelerate, advance, wind on, hurry, fast forward button, fast forward media, fast forward video, skip forward fast, speed up playback, forward faster, double triangle right, two triangles right, twice speed, 2x speed, wind forward, quick forward, jump ahead',
  rewind:
    'back, reverse, backwards, wind back, double arrow, go back, media, player, audio, video, previous, replay, backward, rw, step back, rewind button, rewind media, rewind video, rewind tape, go back fast, back faster, double triangle left, two triangles left, fast reverse, reverse fast, fast backward, wind backward, play backwards, jump back',
  repeat:
    'loop, again, cycle, replay, recurring, repeat track, recur, redo, rotate, media, player, repetition, on repeat, circular, schedule recurring, repeat button, repeat song, repeat playlist, loop playback, loop song, loop video, play again, play on loop, two arrows in a loop, looping arrows, repeat all, repeat one, repeat forever',
  shuffle:
    'random, randomize, randomise, mix, mix up, crossed arrows, scramble, random order, media, player, playlist, music, jumble, reorder, swap, shuffle button, shuffle songs, shuffle playlist, shuffle tracks, play in random order, random play, randomize order, crossing arrows, mix songs, mix tracks, random song, shuffled, random mix',
  bold: 'strong, heavy, thick, bold text, text, format, editor, formatting, emphasis, b, typography, style, weight, wysiwyg, font weight, bold button, bold letter, bold b, bold font, bold style, make bold, bolden, strong text, heavy text, thick letters, capital b, b button, format bold, text weight, boldface',
  italic:
    'oblique, slanted, slant, emphasis, text, format, editor, formatting, i, typography, style, font style, tilt, wysiwyg, italics, italic button, italic letter, italic i, italic font, italic style, make italic, slanted text, slanted letters, leaning text, capital i, i button, format italic, text slant, italicize, cursive style',
  underline:
    'underscore, underlined, text, format, editor, formatting, u, typography, style, emphasis, wysiwyg, font style, mark, underline button, underline letter, underline u, underline text, underline style, make underlined, text with line below, line under text, capital u, u button, format underline, underlined text, line beneath, underscore text, emphasize text',
  strikethrough:
    'strikeout, cross out, crossed out, delete text, text, format, editor, formatting, line through, typography, style, struck, wysiwyg, deleted, s, strikethrough button, strikethrough text, strike text, strike through, line through text, crossed text, cross out text, struck out text, deleted text, s button, format strikethrough, strike out, mark as deleted, scratch out, crossed off',
  heading:
    'title, header, headline, h1, h2, text, format, editor, formatting, subtitle, section title, typography, heading level, large text, wysiwyg, heading button, heading one, heading two, heading text, page heading, section heading, title text, big text, large font, text title, h1 h2, header text, make heading, text size, title style',
  list: 'bullets, bullet list, bulleted, unordered, items, menu, lines, itemize, entries, outline, bullet points, editor, table of contents, list button, bullet list button, bulleted list, bullet points list, unordered list, list items, simple list, dot list, list view, items list, list of items, list layout, rows list, three bullets, dots and lines',
  'list-ordered':
    'numbered, numbered list, numbers, ol, sequence, steps, ranking, rank, 1 2 3, text, format, editor, enumerate, outline, procedure, items, numbered list button, numbered list items, number list, list with numbers, steps list, step by step, one two three, 123 list, sequence list, ranked list, numbered steps, ordered items, numbered bullets, ol list',
  checklist:
    'to do, todo, tasks, task list, checkboxes, tick list, done, completed, items, steps, checklist items, verify, audit, review, check list, to do list, todo list, task checklist, tick list items, checked items, list with ticks, list with checks, completed tasks, task done, finished tasks, checked off, review list, things to do',
  quote:
    'quotation, blockquote, citation, cite, speech marks, quotes, inverted commas, quotation marks, testimonial, text, format, editor, reference, pull quote, double quote, quote button, block quote, blockquote text, quote marks, double quotes, inverted comma, cite text, citation text, pull quote text, quote text, quoted text, testimonial quote, say',
  code: 'programming, source, source code, developer, script, brackets, angle brackets, html, dev, coding, snippet, software, markup, monospace, code button, code block, code snippet, code editor, brackets code, less than greater than, html code, program code, write code, developer code, embed code, view source',
  terminal:
    'console, command line, command prompt, shell, cli, prompt, bash, ssh, command, developer, scripting, repl, devtools, run, terminal window, command line interface, command prompt window, shell window, console window, bash shell, prompt symbol, greater than underscore, run command, type commands, command window, powershell, zsh, tty, devtools console',
  'align-left':
    'flush left, left justify, left aligned, text, format, editor, formatting, paragraph, typography, ragged right, text alignment, wysiwyg, lines, align text left, left aligned text, text left, flush left text, left justified, justify left, ragged right text, left paragraph, align left button, lines aligned left, left edge, left margin, text to the left, paragraph left',
  'align-center':
    'centre, center text, centered, centred, middle, text, format, editor, formatting, paragraph, central, typography, centre align, text alignment, wysiwyg, lines, align text center, centered text, centred text, text center, text centre, middle align, center paragraph, align center button, lines centered, center text button, in the middle, middle text, centre paragraph',
  'align-right':
    'right aligned, flush right, right justify, text, format, editor, formatting, paragraph, typography, ragged left, text alignment, wysiwyg, lines, align text right, right aligned text, text right, flush right text, right justified, justify right, ragged left text, right paragraph, align right button, lines aligned right, right edge, right margin, text to the right, paragraph right',
  'align-justify':
    'full justify, block, text, format, editor, formatting, paragraph, even edges, both sides, typography, text alignment, wysiwyg, lines, justify text, justified text, text justify, full justification, justified paragraph, align both sides, even edges text, block text, justify button, lines even, flush both sides, equal margins, straight edges, newspaper text, paragraph justify',
  indent:
    'increase indent, tab, tab in, move right, indentation, nest, inset, margin, text, format, editor, formatting, paragraph, push in, demote, indent text, indent button, increase indentation, more indentation, move text right, tab right, push right, indent more, indent paragraph, indent list, nest item, nest deeper, child item, sub item, subitem',
  outdent:
    'decrease indent, dedent, unindent, tab out, shift tab, move left, margin, text, format, editor, formatting, paragraph, promote, level up, outdent text, outdent button, decrease indentation, less indentation, move text left, tab left, pull left, indent less, outdent paragraph, outdent list, unnest item, move out, parent level, shift left, un indent',
  table:
    'grid, spreadsheet, rows, columns, cells, data table, tabular, matrix, datasheet, rows and columns, sheet, grid of cells, data grid, records, schedule, spreadsheet table, rows and columns table, table layout, grid table, table of data, insert table, add table, excel, sheet view, cells and rows, table view, data sheet, tabular data',
  columns:
    'column layout, panels, split, vertical, sections, panes, split view, two columns, multi column, side by side, layout, newspaper, dividers, three columns, vertical columns, columns layout, two column layout, split layout, split pane, side by side layout, vertical panes, vertical panels, multi pane, column view, newspaper columns, divided page, page columns, three panes',
  grid: 'tiles, squares, cells, gallery, tile view, matrix, layout, dashboard, apps, blocks, four squares, thumbnails, mosaic, boxes, grid view, panels, grid layout, tile layout, tile grid, four boxes, four squares grid, squares grid, app grid, gallery grid, thumbnail grid, card grid, block layout, apps menu, nine dots',
  layout:
    'template, arrangement, structure, page layout, wireframe, design, panels, sections, split, dashboard, frame, blocks, composition, columns, rows, page template, design layout, site layout, wireframe layout, panel layout, dashboard layout, header and sidebar, window layout, content layout, arrange blocks, frame layout, screen layout, template layout',
  'chart-line':
    'line graph, line chart, graph, trend, analytics, data, statistics, stats, plot, curve, time series, report, metrics, performance, zigzag, visualization, trend line, trend graph, zigzag line, up and down line, stock chart, stock graph, sales over time, time chart, over time, data over time, growth line, line plot, price chart',
  'chart-pie':
    'pie graph, donut, doughnut, circle graph, share, proportion, percentage, segments, slices, analytics, data, statistics, stats, breakdown, distribution, report, pie slice, pie segments, circle chart, round chart, donut chart, doughnut chart, share of total, percentage chart, proportion chart, market share, segmented circle, circular graph, slices chart',
  'trending-up':
    'growth, increase, rising, rise, improve, profit, gain, uptrend, upward trend, performance, analytics, stats, bullish, progress, climb, growth chart, trending upward, going up, upward arrow chart, rising arrow, growth arrow, increase arrow chart, uptrend arrow, climbing, profit arrow, rising trend, positive trend, gain arrow, stock rising, getting better, progress up',
  'trending-down':
    'decline, decrease, falling, fall, drop, loss, downtrend, downward trend, performance, analytics, stats, bearish, regress, slump, reduction, trend chart, trending downward, going down, downward arrow chart, falling arrow, decline arrow, decrease arrow chart, downtrend arrow, sinking, loss arrow, falling trend, negative trend, drop arrow, stock falling, getting worse, regression down',
  activity:
    'pulse, heartbeat, heart rate, ecg, wave, monitor, health, fitness, vitals, waveform, signal, live, status, cardiogram, activity monitor, activity feed, heart beat, pulse line, pulse wave, ecg line, ekg, heartbeat line, health monitor, vital signs, live signal, wave line, recent activity, fitness tracker',
  gauge:
    'meter, dial, speedometer, performance, level, measure, progress, dashboard, indicator, pressure, speed, odometer, kpi, score, kpi chart, speed gauge, speed meter, dial gauge, performance gauge, performance meter, fuel gauge, meter dial, half circle dial, dashboard dial, tachometer, speed dial, level meter, progress meter, scoreboard',
  bug: 'insect, beetle, defect, issue, error, glitch, debug, fault, problem, testing, qa, report bug, ticket, virus, malware, bug report, report a bug, software bug, computer bug, debug tool, fix bug, issue tracker, bug tracker, defect report, ladybug, error report',
  wrench:
    'spanner, tool, tools, repair, fix, maintenance, settings, mechanic, service, adjust, configure, hardware, utility, setup, repair tool, fix tool, service tool, maintenance tool, maintenance mode, adjust tool, mechanic tool, diy, hardware tool, utility tool, build tool, fix it',
  sliders:
    'controls, adjust, equalizer, equaliser, mixer, faders, settings, preferences, filter, tune, tuning, options, configuration, slider controls, slider bars, adjustment sliders, adjust settings, audio mixer, mixing desk, equalizer sliders, filter sliders, tune sliders, preferences sliders, option sliders, control sliders, fine tune, tweak settings',
  toggle:
    'switch, on off, toggle switch, flip, enable, disable, slider, setting, option, binary, control, activate, deactivate, state, light switch, boolean, toggle button, on off switch, switch button, slide switch, enable switch, disable switch, turn on off, switch control, binary switch, pill switch, flip switch, setting switch',
  monitor:
    'screen, display, desktop, computer, pc, tv, television, lcd, desktop computer, widescreen, presentation, workstation, device, hardware, computer monitor, computer screen, desktop monitor, desktop screen, pc screen, display screen, flat screen, tv screen, television screen, widescreen monitor, presentation screen, external display, desktop pc',
  laptop:
    'notebook, computer, pc, portable, device, mobile computer, work, hardware, netbook, workstation, screen, remote work, desktop, machine, personal computer, laptop computer, notebook pc, portable computer, macbook, laptop screen, laptop device, work laptop, mobile pc, personal laptop, computer laptop, notebook computer, remote work device, ultrabook',
  tablet:
    'slate, touchscreen, touch screen, device, mobile, tab, handheld, portable, e-reader, ereader, screen, hardware, pad, mobile device, display, touch, tablet device, tablet computer, touch tablet, ipad, android tablet, slate device, tablet screen, portrait tablet, e reader device, mobile tablet, handheld tablet, large screen mobile, touch device, tablet pc',
  'phone-device':
    'smartphone, mobile, mobile phone, cell phone, cellphone, handset, touchscreen, portable, hardware, telephone, cell, handheld, mobile device, responsive, iphone, android phone, touch phone, handheld phone, phone screen, mobile screen, mobile view, mobile layout, small screen, pocket device',
  wifi: 'wireless, wi-fi, wlan, internet, network, signal, connection, hotspot, router, broadband, connectivity, online, reception, radio waves, access point, lan, wifi signal, wireless signal, wireless network, wireless connection, wireless internet, wlan signal, signal waves, connection waves, hotspot signal, network signal, internet signal, online status, arcs, strength',
  bluetooth:
    'wireless, pairing, pair, short range, connect, connection, device, signal, radio, nearby, discoverable, peripherals, wireless connection, bt, bluetooth signal, bluetooth connection, bluetooth device, bluetooth pairing, bluetooth wireless, wireless pairing, pair device, connect device, nearby devices, bluetooth rune, b rune, short range wireless, wireless accessory, accessories',
  battery:
    'power, charge, charging, energy, level, cell, charged, low battery, full battery, accumulator, power level, electricity, capacity, juice, percentage, power source, battery level, battery life, battery status, battery charge, battery charging, low power, power left, energy level, charge level, full charge, empty battery, phone battery, charge status, power remaining',
  plug: 'power plug, socket, outlet, electric, electricity, cable, connector, adapter, connect, power cord, wall plug, integration, add on, add-on, plugin, charger, electric plug, plug and socket, mains plug, power cable, power connector, electrical plug, plug in, plugged in, connect power, extension',
  'qr-code':
    'barcode, scan, scanner, matrix code, two dimensional code, 2d code, quick response, square code, scan code, code scanner, pattern, data matrix, ticket scan, pay by scan, camera scan, scan qr, scan qr code, qr scanner, qr reader, quick response code, square barcode, matrix barcode, two d barcode, scan to pay, scan to connect, scan with phone, camera scan code, code to scan, scan code square',
  fingerprint:
    'biometric, biometrics, identity, identification, print, thumbprint, thumb print, authentication, security, unlock, scan, finger, verify, sign in, access, finger print, fingerprint scan, fingerprint scanner, fingerprint reader, touch id, thumb scan, biometric login, biometric scan, biometric lock, identity scan, scan finger, swirl lines, whorl, unlock with finger',
  accessibility:
    'a11y, wheelchair, disability, disabled, inclusive, inclusion, universal access, assistive, screen reader, access, handicap, special needs, accessible, vision impaired, mobility, accessible design, accessibility options, accessibility settings, wheelchair user, person in wheelchair, disabled access, universal design, inclusive design, ada, wcag, screen reader support, assistive technology, easy access, disability access',
  language:
    'translate, translation, locale, international, internationalization, i18n, speech, tongue, localization, localisation, multilingual, speak, region, world, language picker, language selector, choose language, change language, select language, translate page, translation tool, multi language, speech bubble letters, foreign language, languages, locale picker, switch language, a and character',
  hourglass:
    'timer, time, wait, waiting, loading, sand, sandglass, sand timer, pending, countdown, delay, progress, duration, processing, egg timer, sand clock, sand glass, time running out, time passing, please wait, loading time, waiting time, countdown timer, wait for it, in progress, busy, processing time',
  history:
    'past, recent, log, previous, time, clock, restore, rewind, undo, timeline, revisions, versions, back in time, activity log, changelog, browsing history, recent history, view history, order history, activity history, change history, version history, revision history, clock with arrow, clock arrow, counterclockwise arrow, time machine, previous versions, show history',
};

// The names of the icons, in the order of the icon set.
const ICON_NAMES: readonly string[] = Object.keys(ICON_PATHS);

// The terms of each icon as lists. The lists are frozen: they are shared by every caller.
export const ICON_TERMS: Readonly<Record<string, readonly string[]>> = Object.freeze(
  Object.fromEntries(Object.entries(TERMS_TEXT).map(([name, text]) => [name, Object.freeze(text.split(',').map((term) => term.trim()))])),
);

// A text as its words: lower case, split at spaces and hyphens. Characters of a regular expression are plain text here,
// because no pattern is built from the query.
const wordsOf = (text: string | null | undefined): string[] =>
  String(text ?? '')
    .toLowerCase()
    .split(/[\s-]+/)
    .filter(Boolean);

// A word without its ending, so a plural and other forms equal the base word: "arrows" and "arrow", "deleting" and "delete",
// "saved" and "save", "copies" and "copy". The ending is kept when less than 3 letters would stay.
const ENDINGS: readonly (readonly [string, string])[] = [
  ['ing', ''],
  ['ed', ''],
  ['ies', 'y'],
  ['es', ''],
  ['s', ''],
];
const stem = (word: string): string => {
  for (const [ending, instead] of ENDINGS) {
    if (word.endsWith(ending) && !word.endsWith('ss') && word.length - ending.length >= 3) {
      return word.slice(0, -ending.length) + instead;
    }
  }
  return word.length > 3 && word.endsWith('e') ? word.slice(0, -1) : word;
};

// How a query word matches a word of a name or a term. WHOLE: the same word or another form of it. START: the query word starts
// the word, but only with two letters or more, so "x" does not match every word that holds an x.
const NONE = 0;
const START = 1;
const WHOLE = 2;
const wordMatch = (queryWord: string, word: string): number => {
  if (queryWord === word || stem(queryWord) === stem(word)) {
    return WHOLE;
  }
  return queryWord.length >= 2 && word.startsWith(queryWord) ? START : NONE;
};

// The best match of a query word among some words.
const bestMatch = (queryWord: string, words: readonly string[]): number =>
  words.reduce((best, word) => Math.max(best, wordMatch(queryWord, word)), NONE);

// The rank of a kind of match. A lower rank comes first.
const RANK_NAME_EQUALS = 0;
const RANK_NAME_WORD = 1;
const RANK_NAME_START = 2;
const RANK_TERM_EQUALS = 3;
const RANK_TERM = 4;

// A term equals the query when it is the whole query, or one single word that is a query word the name did not match. So "back"
// finds the icons with the term "back" before those that only have "backup" or "go back to top", and "back arrow" does the same
// for the word "back" of an icon whose name holds "arrow".
const sameAs = (a: readonly string[], b: readonly string[]): boolean =>
  a.length === b.length && a.every((word, i) => wordMatch(b[i] ?? '', word) === WHOLE);

const termEquals = (words: readonly string[], queryWords: readonly string[], restWords: readonly string[]): boolean => {
  return sameAs(words, queryWords) || (words.length === 1 && restWords.some((word) => wordMatch(word, words[0] ?? '') === WHOLE));
};

interface Match {
  named: number;
  rank: number;
  at: number;
}

// How an icon matches a query, or null when it does not match. Every query word has to match by the name or by a term. The sort
// keys, best first: the number of query words the NAME matches (more first), then the rank, then how early in the list of terms
// the matching term stands (the lists put the other names of the picture first). The given order of the names breaks the rest.
const matchOf = (queryWords: readonly string[], name: string, terms: readonly string[]): Match | null => {
  const nameWords = wordsOf(name);
  const termWords = terms.map(wordsOf);
  const nameMatches = queryWords.map((word) => bestMatch(word, nameWords));
  const restWords = queryWords.filter((word, i) => nameMatches[i] === NONE);
  if (!restWords.every((word) => termWords.some((words) => bestMatch(word, words) > NONE))) {
    return null;
  }
  const named = queryWords.length - restWords.length;
  if (restWords.length === 0) {
    const equals = nameWords.join(' ') === queryWords.join(' ');
    const rank = equals ? RANK_NAME_EQUALS : nameMatches.every((kind) => kind === WHOLE) ? RANK_NAME_WORD : RANK_NAME_START;
    return { named, rank, at: 0 };
  }
  const equalAt = termWords.findIndex((words) => termEquals(words, queryWords, restWords));
  if (equalAt >= 0) {
    return { named, rank: RANK_TERM_EQUALS, at: equalAt };
  }
  return { named, rank: RANK_TERM, at: termWords.findIndex((words) => restWords.some((word) => bestMatch(word, words) > NONE)) };
};

interface Entry {
  name: string;
  position: number;
  match: Match;
}

// The names that match a query, best first (see matchOf for the order). An empty query gives all names. The inputs are not changed.
export const searchIcons = (
  query: string | null | undefined,
  names: readonly string[] = ICON_NAMES,
  terms: Readonly<Record<string, readonly string[]>> = ICON_TERMS,
): string[] => {
  const queryWords = wordsOf(query);
  if (queryWords.length === 0) {
    return [...names];
  }
  return names
    .map((name, position) => ({ name, position, match: matchOf(queryWords, name, terms[name] ?? []) }))
    .filter((entry): entry is Entry => entry.match !== null)
    .toSorted((a, b) => b.match.named - a.match.named || a.match.rank - b.match.rank || a.match.at - b.match.at || a.position - b.position)
    .map((entry) => entry.name);
};
